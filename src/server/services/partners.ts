import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { and, asc, desc, eq, exists, gt, inArray, isNull, ne, or, sql, type SQL } from "drizzle-orm";
import { db, schema, type Db } from "../db/client";
import {
  normalizePhone, toDecimal, toInt, UPLOAD, vehicleLine,
  type Check, type DocType, type PartnerInput, type PartnerStatus,
} from "@/lib/partner";
import { putObject, removeObjects, storageMode } from "../storage/partner-files";

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];
type Actor = { id: string; email: string };

const P = schema.transportPartners;
const sha = (s: string | Buffer) => createHash("sha256").update(s).digest("hex");

/** Repeat applications from the same WhatsApp number within this window update the existing record. */
const REPEAT_WINDOW_DAYS = 90;

/** PA-YYMM-NNNN from its own monthly counter (never collides with RS- inquiries or QT- quotations). */
async function nextRef(tx: Tx, now = new Date()) {
  const ym = `${String(now.getUTCFullYear()).slice(2)}${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const [row] = await tx.insert(schema.counters).values({ name: `partner-${ym}`, value: 1 })
    .onConflictDoUpdate({ target: schema.counters.name, set: { value: sql`${schema.counters.value} + 1` } })
    .returning({ value: schema.counters.value });
  return `PA-${ym}-${String(row.value).padStart(4, "0")}`;
}

const newUploadToken = () => {
  const token = randomBytes(32).toString("base64url");
  return { token, hash: sha(token), expires: new Date(Date.now() + UPLOAD.tokenTtlMs) };
};

export type CreateResult = { id: string; reference: string; duplicate: boolean; uploadToken: string; vehicleIds: string[] };

/**
 * Stores one application (partner, vehicles, areas, pricing) in a single transaction.
 * Same idempotency key => the same record. Same WhatsApp number within 90 days (not rejected) => no second
 * record: the existing one is flagged as a repeat and the new answers are kept in its history for staff.
 */
export async function createPartnerApplication(d: PartnerInput, meta: { ipHash: string }): Promise<CreateResult> {
  const whatsapp = normalizePhone(d.whatsapp)!;
  const up = newUploadToken();
  return db().transaction(async (tx) => {
    const since = new Date(Date.now() - REPEAT_WINDOW_DAYS * 86400_000);
    const conds = [and(eq(P.whatsapp, whatsapp), gt(P.createdAt, since), ne(P.status, "rejected"))];
    if (d.idempotencyKey) conds.push(eq(P.idempotencyKey, d.idempotencyKey));
    const [existing] = await tx.select({ id: P.id, reference: P.reference, idem: P.idempotencyKey }).from(P)
      .where(and(isNull(P.deletedAt), or(...conds))).orderBy(desc(P.createdAt)).limit(1);

    if (existing) {
      const sameSubmit = !!d.idempotencyKey && existing.idem === d.idempotencyKey;
      await tx.update(P).set({
        uploadTokenHash: up.hash, uploadExpiresAt: up.expires, updatedAt: new Date(),
        ...(sameSubmit ? {} : { submissionCount: sql`${P.submissionCount} + 1`, lastSubmittedAt: new Date() }),
      }).where(eq(P.id, existing.id));
      if (!sameSubmit) {
        await tx.insert(schema.partnerActivities).values({
          partnerId: existing.id, type: "repeat_submission",
          summary: `Applied again from the same WhatsApp number: ${d.vehicles.map(vehicleLine).join("; ")}`,
          meta: { submitted: { ...d, website: undefined, attribution: undefined } },
        });
      }
      const vehicles = await tx.select({ id: schema.partnerVehicles.id }).from(schema.partnerVehicles)
        .where(eq(schema.partnerVehicles.partnerId, existing.id)).orderBy(asc(schema.partnerVehicles.position));
      return { id: existing.id, reference: existing.reference, duplicate: true, uploadToken: up.token, vehicleIds: vehicles.map((v) => v.id) };
    }

    const reference = await nextRef(tx);
    const now = new Date().toISOString();
    const [row] = await tx.insert(P).values({
      reference, track: d.track, partnerType: d.partnerType, fullName: d.fullName, companyName: d.companyName || null,
      crNumber: d.crNumber || null, whatsapp, altPhone: d.altPhone ? normalizePhone(d.altPhone) ?? d.altPhone : null,
      email: d.email ? d.email.toLowerCase() : null, city: d.city, preferredLanguage: d.language, operatingCard: d.operatingCard || null,
      locale: d.locale, nationwide: d.nationwide, intercity: d.intercity === "yes", tripTypes: d.tripTypes, availability: d.availability,
      urgent: d.urgent === "yes", routes: d.routes || null, otherAreas: d.otherAreas || null,
      consent: {
        owner: d.confirmOwner, accurate: d.confirmAccurate, verification: d.confirmVerification, privacy: d.confirmPrivacy,
        contact: d.confirmContact, at: now, policy: `/${d.locale}/privacy-policy/`,
      },
      sourcePage: d.source || null, attribution: Object.keys(d.attribution).length ? d.attribution : null,
      idempotencyKey: d.idempotencyKey || null, ipHash: meta.ipHash, uploadTokenHash: up.hash, uploadExpiresAt: up.expires,
    }).returning({ id: P.id });

    const vehicles = await tx.insert(schema.partnerVehicles).values(d.vehicles.map((v, i) => ({
      partnerId: row.id, position: i, category: v.category, make: v.make, model: v.model || null, year: toInt(v.year),
      quantity: toInt(v.quantity) ?? 1, registrationType: v.registrationType || null, registrationExpiry: v.registrationExpiry || null,
      ownership: v.ownership, plateNumber: v.plate || null, condition: v.condition || null, seats: toInt(v.seats),
      payloadTonnes: toDecimal(v.payload), deckLengthM: toDecimal(v.deckLength), deckWidthM: toDecimal(v.deckWidth),
      axles: toInt(v.axles), hydraulic: v.hydraulic ? v.hydraulic === "yes" : null, loading: v.loading || null,
      recoveryType: v.recoveryType || null, carCapacity: toInt(v.carCapacity), attachments: v.attachments || null, specs: v.specs || null,
    }))).returning({ id: schema.partnerVehicles.id });

    if (d.areas.length) {
      await tx.insert(schema.partnerOperatingAreas).values(d.areas.map((city) => ({ partnerId: row.id, city }))).onConflictDoNothing();
    }
    await tx.insert(schema.partnerPricing).values({
      partnerId: row.id, rateModel: d.rateModel, pricePerKm: toDecimal(d.pricePerKm), minCharge: toDecimal(d.minCharge),
      cityRates: d.cityRates || null, returnPricing: d.returnPricing || null, loadingCharges: d.loadingCharges || null,
      waitingCharges: d.waitingCharges || null, vatStatus: d.vat, canInvoice: d.invoice === "yes", lowestQuote: d.lowestQuote || null,
      notes: d.commercialNotes || null,
    });
    await tx.insert(schema.partnerActivities).values({
      partnerId: row.id, type: "submitted",
      summary: `Application ${reference} submitted (${d.track}) with ${d.vehicles.length} vehicle entr${d.vehicles.length === 1 ? "y" : "ies"}`,
    });
    return { id: row.id, reference, duplicate: false, uploadToken: up.token, vehicleIds: vehicles.map((v) => v.id) };
  });
}

/** Resolves an upload token to its application while the upload window is open. */
export async function partnerForUpload(token: string) {
  if (!/^[A-Za-z0-9_-]{30,60}$/.test(token)) return null;
  const [row] = await db().select({ id: P.id, reference: P.reference }).from(P)
    .where(and(eq(P.uploadTokenHash, sha(token)), gt(P.uploadExpiresAt, new Date()), isNull(P.deletedAt))).limit(1);
  return row ?? null;
}

export type UploadOutcome = { ok: true; duplicate: boolean } | { ok: false; error: "limit" | "vehicle" | "storage" };

export async function storePartnerDocument(partnerId: string, f: { bytes: Buffer; mime: string; docType: DocType; vehicleId?: string; expiryDate?: string }): Promise<UploadOutcome> {
  const hash = sha(f.bytes);
  const [{ n }] = await db().select({ n: sql<number>`count(*)::int` }).from(schema.partnerDocuments).where(eq(schema.partnerDocuments.partnerId, partnerId));
  if (n >= UPLOAD.maxFiles) return { ok: false, error: "limit" };
  if (f.vehicleId) {
    const [v] = await db().select({ id: schema.partnerVehicles.id }).from(schema.partnerVehicles)
      .where(and(eq(schema.partnerVehicles.id, f.vehicleId), eq(schema.partnerVehicles.partnerId, partnerId))).limit(1);
    if (!v) return { ok: false, error: "vehicle" };
  }
  const mode = storageMode();
  const ext = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" }[f.mime] ?? "bin";
  // Random, meaningless key: no name, phone or plate ever appears in a storage path.
  const path = mode === "supabase" ? `${partnerId}/${randomBytes(12).toString("hex")}.${ext}` : "";
  const [doc] = await db().insert(schema.partnerDocuments).values({
    partnerId, vehicleId: f.vehicleId ?? null, docType: f.docType, storage: mode, storagePath: path, mime: f.mime,
    sizeBytes: f.bytes.length, sha256: hash, expiryDate: f.expiryDate || null,
  }).onConflictDoNothing().returning({ id: schema.partnerDocuments.id });
  if (!doc) return { ok: true, duplicate: true };
  try {
    if (mode === "supabase") await putObject(path, f.bytes, f.mime);
    else await db().insert(schema.partnerFileBlobs).values({ documentId: doc.id, data: f.bytes });
  } catch (err) {
    await db().delete(schema.partnerDocuments).where(eq(schema.partnerDocuments.id, doc.id));
    console.error("[partner-upload] storage failed:", err instanceof Error ? err.message : err);
    return { ok: false, error: "storage" };
  }
  await db().insert(schema.partnerActivities).values({ partnerId, type: "document", summary: `Uploaded: ${f.docType} (${Math.round(f.bytes.length / 1024)} KB)` });
  return { ok: true, duplicate: false };
}

/* ================================================================== admin (callers must run requireAdmin first) */

export type PartnerFilters = { q?: string; status?: string; category?: string; city?: string; type?: string; track?: string; limit?: number; offset?: number };

function filterWhere(f: PartnerFilters): SQL | undefined {
  const w: (SQL | undefined)[] = [isNull(P.deletedAt)];
  if (f.status) w.push(eq(P.status, f.status as PartnerStatus));
  if (f.type) w.push(eq(P.partnerType, f.type));
  if (f.track) w.push(eq(P.track, f.track));
  if (f.category) {
    w.push(exists(db().select({ x: sql`1` }).from(schema.partnerVehicles)
      .where(and(eq(schema.partnerVehicles.partnerId, P.id), eq(schema.partnerVehicles.category, f.category)))));
  }
  if (f.city) {
    w.push(or(eq(P.nationwide, true), exists(db().select({ x: sql`1` }).from(schema.partnerOperatingAreas)
      .where(and(eq(schema.partnerOperatingAreas.partnerId, P.id), eq(schema.partnerOperatingAreas.city, f.city))))));
  }
  if (f.q) {
    const like = `%${f.q.replace(/[%_\\]/g, (c) => `\\${c}`)}%`;
    const digits = f.q.replace(/\D/g, "");
    w.push(or(
      sql`${P.fullName} ilike ${like}`, sql`${P.companyName} ilike ${like}`, sql`${P.reference} ilike ${like}`, sql`${P.email} ilike ${like}`,
      ...(digits.length >= 5 ? [sql`regexp_replace(${P.whatsapp}, '\\D', '', 'g') like ${`%${digits}%`}`, sql`regexp_replace(coalesce(${P.altPhone}, ''), '\\D', '', 'g') like ${`%${digits}%`}`] : []),
    ));
  }
  return and(...w);
}

export async function listPartners(f: PartnerFilters) {
  const where = filterWhere(f);
  const [rows, [{ total }]] = await Promise.all([
    db().select({
      id: P.id, reference: P.reference, track: P.track, partnerType: P.partnerType, fullName: P.fullName, companyName: P.companyName,
      whatsapp: P.whatsapp, city: P.city, status: P.status, nationwide: P.nationwide, createdAt: P.createdAt,
      submissionCount: P.submissionCount, contactVerifiedAt: P.contactVerifiedAt, documentsReviewedAt: P.documentsReviewedAt, vehicleVerifiedAt: P.vehicleVerifiedAt,
      vehicles: sql<string>`(select string_agg(category || case when quantity > 1 then ' x' || quantity else '' end, ', ' order by position) from partner_vehicles v where v.partner_id = ${P.id})`,
      docs: sql<number>`(select count(*)::int from partner_documents d where d.partner_id = ${P.id})`,
      rateModel: sql<string | null>`(select rate_model from partner_pricing pp where pp.partner_id = ${P.id} order by created_at limit 1)`,
      pricePerKm: sql<string | null>`(select price_per_km from partner_pricing pp where pp.partner_id = ${P.id} order by created_at limit 1)`,
      minCharge: sql<string | null>`(select min_charge from partner_pricing pp where pp.partner_id = ${P.id} order by created_at limit 1)`,
      vat: sql<string | null>`(select vat_status from partner_pricing pp where pp.partner_id = ${P.id} order by created_at limit 1)`,
    }).from(P).where(where).orderBy(desc(P.createdAt)).limit(f.limit ?? 25).offset(f.offset ?? 0),
    db().select({ total: sql<number>`count(*)::int` }).from(P).where(where),
  ]);
  return { rows, total };
}

export async function partnerCounts() {
  const rows = await db().select({ status: P.status, n: sql<number>`count(*)::int` }).from(P).where(isNull(P.deletedAt)).groupBy(P.status);
  return Object.fromEntries(rows.map((r) => [r.status, r.n])) as Record<string, number>;
}

export async function getPartner(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const [partner] = await db().select().from(P).where(and(eq(P.id, id), isNull(P.deletedAt))).limit(1);
  if (!partner) return null;
  const [vehicles, areas, pricing, documents, activities, others] = await Promise.all([
    db().select().from(schema.partnerVehicles).where(eq(schema.partnerVehicles.partnerId, id)).orderBy(asc(schema.partnerVehicles.position)),
    db().select({ city: schema.partnerOperatingAreas.city }).from(schema.partnerOperatingAreas).where(eq(schema.partnerOperatingAreas.partnerId, id)),
    db().select().from(schema.partnerPricing).where(eq(schema.partnerPricing.partnerId, id)).orderBy(asc(schema.partnerPricing.createdAt)),
    db().select({
      id: schema.partnerDocuments.id, docType: schema.partnerDocuments.docType, mime: schema.partnerDocuments.mime, sizeBytes: schema.partnerDocuments.sizeBytes,
      vehicleId: schema.partnerDocuments.vehicleId, verificationStatus: schema.partnerDocuments.verificationStatus, createdAt: schema.partnerDocuments.createdAt,
    }).from(schema.partnerDocuments).where(eq(schema.partnerDocuments.partnerId, id)).orderBy(asc(schema.partnerDocuments.createdAt)),
    db().select({ id: schema.partnerActivities.id, type: schema.partnerActivities.type, summary: schema.partnerActivities.summary, createdAt: schema.partnerActivities.createdAt, actor: schema.adminUsers.name })
      .from(schema.partnerActivities).leftJoin(schema.adminUsers, eq(schema.adminUsers.id, schema.partnerActivities.actorId))
      .where(eq(schema.partnerActivities.partnerId, id)).orderBy(desc(schema.partnerActivities.createdAt)),
    // Other applications from the same number (e.g. an earlier rejected one): staff see the history.
    db().select({ id: P.id, reference: P.reference, status: P.status, createdAt: P.createdAt }).from(P)
      .where(and(eq(P.whatsapp, partner.whatsapp), ne(P.id, id), isNull(P.deletedAt))).orderBy(desc(P.createdAt)).limit(10),
  ]);
  return { partner, vehicles, areas: areas.map((a) => a.city), pricing, documents, activities, others };
}
export type PartnerDetail = NonNullable<Awaited<ReturnType<typeof getPartner>>>;

export async function setPartnerStatus(id: string, status: PartnerStatus, actor: Actor, reason?: string) {
  return db().transaction(async (tx) => {
    const [before] = await tx.select({ status: P.status, c: P.contactVerifiedAt, d: P.documentsReviewedAt, v: P.vehicleVerifiedAt }).from(P).where(eq(P.id, id)).limit(1);
    if (!before) throw new Error("not_found");
    if (before.status === status) return { ok: true as const };
    // Approval is a decision on verified facts, never a default: all three checkpoints must be ticked first.
    if (status === "approved" && !(before.c && before.d && before.v)) return { ok: false as const, error: "Tick contact verified, documents reviewed and vehicle verified before approving." };
    await tx.update(P).set({ status, updatedAt: new Date(), ...(status === "approved" ? { approvedAt: new Date() } : {}) }).where(eq(P.id, id));
    await tx.insert(schema.partnerActivities).values({ partnerId: id, actorId: actor.id, type: "status", summary: `Status: ${before.status} → ${status}${reason ? ` (${reason})` : ""}` });
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "partner.status", entity: "transport_partner", entityId: id, before: { status: before.status }, after: { status, reason } });
    return { ok: true as const };
  });
}

const CHECK_COLS = {
  contact: { at: "contactVerifiedAt", by: "contactVerifiedBy" },
  documents: { at: "documentsReviewedAt", by: "documentsReviewedBy" },
  vehicle: { at: "vehicleVerifiedAt", by: "vehicleVerifiedBy" },
} as const;

export async function setPartnerCheck(id: string, check: Check, on: boolean, actor: Actor) {
  const c = CHECK_COLS[check];
  await db().transaction(async (tx) => {
    await tx.update(P).set({ [c.at]: on ? new Date() : null, [c.by]: on ? actor.id : null, updatedAt: new Date() }).where(eq(P.id, id));
    // Unticking a checkpoint on an approved partner sends them back to verification.
    if (!on) await tx.update(P).set({ status: "under_verification" }).where(and(eq(P.id, id), eq(P.status, "approved")));
    await tx.insert(schema.partnerActivities).values({ partnerId: id, actorId: actor.id, type: "check", summary: `${on ? "Ticked" : "Unticked"}: ${check}` });
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: `partner.check.${check}`, entity: "transport_partner", entityId: id, after: { on } });
  });
}

export async function addPartnerNote(id: string, body: string, actor: Actor) {
  await db().insert(schema.partnerActivities).values({ partnerId: id, actorId: actor.id, type: "note", summary: body });
}

export async function logPartnerContact(id: string, actor: Actor) {
  await db().insert(schema.partnerActivities).values({ partnerId: id, actorId: actor.id, type: "whatsapp", summary: "WhatsApp chat opened from the CRM" });
}

export async function setDocumentStatus(docId: string, status: "accepted" | "rejected" | "pending", actor: Actor) {
  const [d] = await db().update(schema.partnerDocuments).set({ verificationStatus: status, reviewedBy: actor.id, reviewedAt: new Date() })
    .where(eq(schema.partnerDocuments.id, docId)).returning({ partnerId: schema.partnerDocuments.partnerId, docType: schema.partnerDocuments.docType });
  if (!d) return null;
  await db().insert(schema.partnerActivities).values({ partnerId: d.partnerId, actorId: actor.id, type: "document_review", summary: `${d.docType} marked ${status}` });
  await db().insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "partner.document.review", entity: "partner_document", entityId: docId, after: { status } });
  return d.partnerId;
}

export async function getDocument(docId: string) {
  if (!/^[0-9a-f-]{36}$/i.test(docId)) return null;
  const [d] = await db().select({ id: schema.partnerDocuments.id, partnerId: schema.partnerDocuments.partnerId, storage: schema.partnerDocuments.storage, storagePath: schema.partnerDocuments.storagePath, mime: schema.partnerDocuments.mime, docType: schema.partnerDocuments.docType })
    .from(schema.partnerDocuments).innerJoin(P, eq(P.id, schema.partnerDocuments.partnerId))
    .where(and(eq(schema.partnerDocuments.id, docId), isNull(P.deletedAt))).limit(1);
  return d ?? null;
}

/**
 * Permanent delete (owner only): for clearly marked test records and data-deletion requests.
 * Removes the partner, its vehicles, pricing, documents and stored files. The audit log keeps who deleted what.
 */
export async function deletePartner(id: string, actor: Actor) {
  const [p] = await db().select({ reference: P.reference, fullName: P.fullName }).from(P).where(eq(P.id, id)).limit(1);
  if (!p) return false;
  const files = await db().select({ path: schema.partnerDocuments.storagePath }).from(schema.partnerDocuments)
    .where(and(eq(schema.partnerDocuments.partnerId, id), eq(schema.partnerDocuments.storage, "supabase")));
  await db().transaction(async (tx) => {
    await tx.delete(P).where(eq(P.id, id));
    await tx.insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "partner.delete", entity: "transport_partner", entityId: id, before: { reference: p.reference } });
  });
  await removeObjects(files.map((f) => f.path));
  return true;
}

/** Rows for the approved-partner CSV. Plate numbers, CR numbers, documents and IP hashes are never exported. */
export async function exportPartners(status: PartnerStatus, actor: Actor) {
  const rows = await db().select({
    reference: P.reference, status: P.status, track: P.track, partnerType: P.partnerType, fullName: P.fullName, companyName: P.companyName,
    whatsapp: P.whatsapp, email: P.email, city: P.city, language: P.preferredLanguage, nationwide: P.nationwide, approvedAt: P.approvedAt,
    areas: sql<string>`(select string_agg(city, ' ') from partner_operating_areas a where a.partner_id = ${P.id})`,
    vehicles: sql<string>`(select string_agg(category || ':' || make || coalesce(' ' || model, '') || coalesce(' ' || year, '') || ' x' || quantity || coalesce(' ' || payload_tonnes || 't', ''), ' | ' order by position) from partner_vehicles v where v.partner_id = ${P.id})`,
    rateModel: sql<string>`(select rate_model from partner_pricing pp where pp.partner_id = ${P.id} order by created_at limit 1)`,
    pricePerKm: sql<string>`(select price_per_km from partner_pricing pp where pp.partner_id = ${P.id} order by created_at limit 1)`,
    minCharge: sql<string>`(select min_charge from partner_pricing pp where pp.partner_id = ${P.id} order by created_at limit 1)`,
    vat: sql<string>`(select vat_status from partner_pricing pp where pp.partner_id = ${P.id} order by created_at limit 1)`,
  }).from(P).where(and(isNull(P.deletedAt), eq(P.status, status))).orderBy(asc(P.reference));
  await db().insert(schema.auditLogs).values({ actorId: actor.id, actorEmail: actor.email, action: "partner.export", entity: "transport_partner", after: { status, rows: rows.length } });
  return rows;
}

/** For the dashboard: newest applications needing a first look. */
export async function recentPartners(limit = 6) {
  return db().select({ id: P.id, reference: P.reference, fullName: P.fullName, companyName: P.companyName, city: P.city, track: P.track, createdAt: P.createdAt })
    .from(P).where(and(isNull(P.deletedAt), inArray(P.status, ["new", "pending_review"]))).orderBy(desc(P.createdAt)).limit(limit);
}

