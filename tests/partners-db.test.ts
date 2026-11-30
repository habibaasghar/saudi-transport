import { afterAll, describe, expect, it } from "vitest";
import { eq, like } from "drizzle-orm";
import { db, schema } from "@/server/db/client";
import {
  createPartnerApplication, deletePartner, getPartner, listPartners, partnerForUpload, setPartnerCheck, setPartnerStatus, storePartnerDocument,
} from "@/server/services/partners";
import { emptyPartner, emptyVehicle, type PartnerInput } from "@/lib/partner";

/**
 * Runs against the real database only when DATABASE_URL is set (after drizzle/0002_partners.sql is applied).
 * Every record is named "TEST vitest ..." with a 05000xxxxx number, and is hard-deleted in afterAll.
 */
const run = !!process.env.DATABASE_URL;
const TAG = `TEST vitest ${Date.now()}`;
const phone = `05000${String(Date.now()).slice(-5)}`;
const actor = { id: "00000000-0000-0000-0000-000000000000", email: "vitest@example.com" };
const ids: string[] = [];

const app = (over: Partial<PartnerInput> = {}): PartnerInput => ({
  ...emptyPartner("heavy", "en"),
  partnerType: "fleet_owner", fullName: TAG, companyName: `${TAG} Co`, whatsapp: phone, city: "Riyadh", language: "en",
  vehicles: [
    { ...emptyVehicle("lowbed"), make: "TEST Actros", year: "2019", quantity: "3", registrationType: "public_transport", ownership: "company_owned", condition: "good", payload: "60", deckLength: "13.5", hydraulic: "yes", plate: "TEST 1234" },
    { ...emptyVehicle("recovery_truck"), make: "TEST Isuzu", year: "2021", registrationType: "private_transport", ownership: "owned", condition: "excellent", recoveryType: "sliding_hydraulic" },
  ],
  areas: ["riyadh", "jubail"], intercity: "yes", tripTypes: "both", availability: "now", urgent: "yes",
  rateModel: "per_km", pricePerKm: "7.5", minCharge: "1500", vat: "excluded", invoice: "yes",
  confirmOwner: true, confirmAccurate: true, confirmVerification: true, confirmPrivacy: true, confirmContact: true,
  idempotencyKey: `vt-${Date.now()}`, ...over,
});

afterAll(async () => {
  // Remote database: allow for ~300 ms round trips from a developer machine.
  if (!run) return;
  const rows = await db().select({ id: schema.transportPartners.id }).from(schema.transportPartners).where(like(schema.transportPartners.fullName, `${TAG}%`));
  // Not the real admin delete (it needs an admin_users row for the audit actor): direct cleanup of TEST rows only.
  for (const r of rows) await db().delete(schema.transportPartners).where(eq(schema.transportPartners.id, r.id));
  await db().delete(schema.auditLogs).where(eq(schema.auditLogs.actorEmail, actor.email));
}, 120_000);

describe.skipIf(!run)("partner applications (database)", { timeout: 120_000 }, () => {
  it("stores partner, vehicles, areas and pricing with a PA- reference", async () => {
    const r = await createPartnerApplication(app(), { ipHash: "vitest" });
    ids.push(r.id);
    expect(r.reference).toMatch(/^PA-\d{4}-\d{4}$/);
    expect(r.duplicate).toBe(false);
    expect(r.vehicleIds).toHaveLength(2);
    const d = (await getPartner(r.id))!;
    expect(d.partner.whatsapp).toBe(`+966${phone.slice(1)}`);
    expect(d.partner.status).toBe("new");
    expect(d.vehicles[0].payloadTonnes).toBe("60.00");
    expect(d.vehicles[0].quantity).toBe(3);
    expect(d.vehicles[0].plateNumber).toBe("TEST 1234");
    expect(d.areas.sort()).toEqual(["jubail", "riyadh"]);
    expect(d.pricing[0].pricePerKm).toBe("7.50");
    expect(d.partner.contactVerifiedAt).toBeNull();
  });

  it("same idempotency key or same WhatsApp number never creates a second record", async () => {
    const again = await createPartnerApplication(app({ idempotencyKey: ids.length ? (await getPartner(ids[0]))!.partner.idempotencyKey! : "" }), { ipHash: "vitest" });
    expect(again.duplicate).toBe(true);
    expect(again.id).toBe(ids[0]);
    const other = await createPartnerApplication(app({ idempotencyKey: `vt2-${Date.now()}` }), { ipHash: "vitest" });
    expect(other.duplicate).toBe(true);
    expect(other.id).toBe(ids[0]);
    const d = (await getPartner(ids[0]))!;
    expect(d.partner.submissionCount).toBe(2);
    expect(d.activities.some((a) => a.type === "repeat_submission")).toBe(true);
  });

  it("upload token works only for its application; files are deduped and sniffed upstream", async () => {
    const r = await createPartnerApplication(app({ idempotencyKey: `vt3-${Date.now()}` }), { ipHash: "vitest" });
    const p = await partnerForUpload(r.uploadToken);
    expect(p?.id).toBe(ids[0]);
    expect(await partnerForUpload("x".repeat(43))).toBeNull();
    const jpeg = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(2000, 7)]);
    const a = await storePartnerDocument(ids[0], { bytes: jpeg, mime: "image/jpeg", docType: "equipment_photo", vehicleId: r.vehicleIds[0] });
    expect(a).toEqual({ ok: true, duplicate: false });
    const b = await storePartnerDocument(ids[0], { bytes: jpeg, mime: "image/jpeg", docType: "equipment_photo" });
    expect(b).toEqual({ ok: true, duplicate: true });
    const wrongVehicle = await storePartnerDocument(ids[0], { bytes: Buffer.concat([jpeg, Buffer.from([1])]), mime: "image/jpeg", docType: "vehicle_photo", vehicleId: "11111111-1111-1111-1111-111111111111" });
    expect(wrongVehicle).toEqual({ ok: false, error: "vehicle" });
    const d = (await getPartner(ids[0]))!;
    expect(d.documents).toHaveLength(1);
    expect(d.documents[0].verificationStatus).toBe("pending");
  });

  it("admin search and filters find it by phone digits, category and city", async () => {
    const byPhone = await listPartners({ q: phone.slice(-7) });
    expect(byPhone.rows.map((x) => x.id)).toContain(ids[0]);
    expect((await listPartners({ category: "lowbed", city: "jubail", q: TAG })).total).toBe(1);
    expect((await listPartners({ category: "gmc_yukon", q: TAG })).total).toBe(0);
  });

  it("approval is refused until contact, documents and vehicle are all verified", async () => {
    const [admin] = await db().select().from(schema.adminUsers).limit(1);
    const who = admin ? { id: admin.id, email: actor.email } : null;
    if (!who) return; // needs one admin_users row for the actor foreign keys
    expect((await setPartnerStatus(ids[0], "approved", who)).ok).toBe(false);
    await setPartnerCheck(ids[0], "contact", true, who);
    await setPartnerCheck(ids[0], "documents", true, who);
    expect((await setPartnerStatus(ids[0], "approved", who)).ok).toBe(false);
    await setPartnerCheck(ids[0], "vehicle", true, who);
    expect((await setPartnerStatus(ids[0], "approved", who)).ok).toBe(true);
    await setPartnerCheck(ids[0], "vehicle", false, who);
    expect((await getPartner(ids[0]))!.partner.status).toBe("under_verification");
    expect(await deletePartner(ids[0], who)).toBe(true);
    expect(await getPartner(ids[0])).toBeNull();
  });
});
