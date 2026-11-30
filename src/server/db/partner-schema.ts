import { sql } from "drizzle-orm";
import {
  boolean, check, customType, index, integer, jsonb, numeric, pgEnum, pgTable, primaryKey, text, timestamp, uniqueIndex, uuid,
} from "drizzle-orm/pg-core";
import { adminUsers } from "./schema";

/**
 * Transport partner network (2026-11-30): vehicle owners, operators and fleets who apply to receive job offers.
 * B2B subcontractor registration, not employment: every application carries at least one vehicle.
 * Verification is three separate staff checkpoints (contact, documents, vehicle) plus the status; nothing is
 * ever marked verified by the applicant or by an upload. Plate numbers and documents are admin-only.
 * Like every CRM table: RLS on, no policies, so only the server role can read or write.
 */
const bytea = customType<{ data: Buffer; driverData: Buffer }>({ dataType: () => "bytea" });

const id = () => uuid("id").primaryKey().defaultRandom();
const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();
const updatedAt = () => timestamp("updated_at", { withTimezone: true }).notNull().defaultNow();

export const partnerStatus = pgEnum("partner_status", [
  "new", "pending_review", "documents_required", "under_verification", "approved", "rejected", "suspended",
]);

export const transportPartners = pgTable("transport_partners", {
  id: id(),
  reference: text("reference").notNull(), // PA-YYMM-NNNN, shown to the applicant
  track: text("track").notNull(), // heavy | passenger (which landing page)
  partnerType: text("partner_type").notNull(),
  fullName: text("full_name").notNull(),
  companyName: text("company_name"),
  crNumber: text("cr_number"),
  whatsapp: text("whatsapp").notNull(), // E.164, used for duplicate detection
  altPhone: text("alt_phone"),
  email: text("email"),
  city: text("city").notNull(),
  preferredLanguage: text("preferred_language").notNull(),
  operatingCard: text("operating_card"), // yes | no | not_sure (self-declared)
  locale: text("locale").notNull().default("en"),
  status: partnerStatus("status").notNull().default("new"),
  contactVerifiedAt: timestamp("contact_verified_at", { withTimezone: true }),
  contactVerifiedBy: uuid("contact_verified_by").references(() => adminUsers.id, { onDelete: "set null" }),
  documentsReviewedAt: timestamp("documents_reviewed_at", { withTimezone: true }),
  documentsReviewedBy: uuid("documents_reviewed_by").references(() => adminUsers.id, { onDelete: "set null" }),
  vehicleVerifiedAt: timestamp("vehicle_verified_at", { withTimezone: true }),
  vehicleVerifiedBy: uuid("vehicle_verified_by").references(() => adminUsers.id, { onDelete: "set null" }),
  approvedAt: timestamp("approved_at", { withTimezone: true }),
  nationwide: boolean("nationwide").notNull().default(false),
  intercity: boolean("intercity"),
  tripTypes: text("trip_types"),
  availability: text("availability"),
  urgent: boolean("urgent"),
  routes: text("routes"),
  otherAreas: text("other_areas"),
  consent: jsonb("consent").$type<Record<string, boolean | string>>().notNull(),
  sourcePage: text("source_page"),
  attribution: jsonb("attribution").$type<Record<string, string>>(),
  idempotencyKey: text("idempotency_key"),
  ipHash: text("ip_hash"),
  uploadTokenHash: text("upload_token_hash"),
  uploadExpiresAt: timestamp("upload_expires_at", { withTimezone: true }),
  submissionCount: integer("submission_count").notNull().default(1),
  lastSubmittedAt: timestamp("last_submitted_at", { withTimezone: true }).notNull().defaultNow(),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  createdAt: createdAt(),
  updatedAt: updatedAt(),
}, (t) => [
  uniqueIndex("transport_partners_reference_uq").on(t.reference),
  uniqueIndex("transport_partners_idem_uq").on(t.idempotencyKey).where(sql`${t.idempotencyKey} is not null`),
  uniqueIndex("transport_partners_upload_uq").on(t.uploadTokenHash).where(sql`${t.uploadTokenHash} is not null`),
  index("transport_partners_whatsapp_idx").on(t.whatsapp),
  index("transport_partners_status_created_idx").on(t.status, t.createdAt.desc()),
  check("transport_partners_track_chk", sql`${t.track} in ('heavy','passenger')`),
]).enableRLS();

export const partnerVehicles = pgTable("partner_vehicles", {
  id: id(),
  partnerId: uuid("partner_id").notNull().references(() => transportPartners.id, { onDelete: "cascade" }),
  position: integer("position").notNull().default(0),
  category: text("category").notNull(),
  make: text("make").notNull(),
  model: text("model"),
  year: integer("year"),
  quantity: integer("quantity").notNull().default(1),
  registrationType: text("registration_type"),
  registrationExpiry: text("registration_expiry"), // YYYY-MM-DD as entered
  ownership: text("ownership").notNull(),
  plateNumber: text("plate_number"), // admin-only, never exported
  condition: text("condition"),
  seats: integer("seats"),
  payloadTonnes: numeric("payload_tonnes", { precision: 7, scale: 2 }),
  deckLengthM: numeric("deck_length_m", { precision: 6, scale: 2 }),
  deckWidthM: numeric("deck_width_m", { precision: 6, scale: 2 }),
  axles: integer("axles"),
  hydraulic: boolean("hydraulic"),
  loading: text("loading"),
  recoveryType: text("recovery_type"),
  carCapacity: integer("car_capacity"),
  attachments: text("attachments"),
  specs: text("specs"),
  createdAt: createdAt(),
}, (t) => [
  index("partner_vehicles_partner_idx").on(t.partnerId, t.position),
  index("partner_vehicles_category_idx").on(t.category),
  check("partner_vehicles_qty_chk", sql`${t.quantity} between 1 and 500`),
]).enableRLS();

export const partnerOperatingAreas = pgTable("partner_operating_areas", {
  partnerId: uuid("partner_id").notNull().references(() => transportPartners.id, { onDelete: "cascade" }),
  city: text("city").notNull(),
}, (t) => [
  primaryKey({ columns: [t.partnerId, t.city] }),
  index("partner_operating_areas_city_idx").on(t.city),
]).enableRLS();

export const partnerPricing = pgTable("partner_pricing", {
  id: id(),
  partnerId: uuid("partner_id").notNull().references(() => transportPartners.id, { onDelete: "cascade" }),
  vehicleId: uuid("vehicle_id").references(() => partnerVehicles.id, { onDelete: "cascade" }),
  rateModel: text("rate_model").notNull(),
  pricePerKm: numeric("price_per_km", { precision: 9, scale: 2 }),
  minCharge: numeric("min_charge", { precision: 10, scale: 2 }),
  cityRates: text("city_rates"),
  returnPricing: text("return_pricing"),
  loadingCharges: text("loading_charges"),
  waitingCharges: text("waiting_charges"),
  vatStatus: text("vat_status").notNull(),
  canInvoice: boolean("can_invoice"),
  lowestQuote: text("lowest_quote"),
  notes: text("notes"),
  createdAt: createdAt(),
}, (t) => [index("partner_pricing_partner_idx").on(t.partnerId)]).enableRLS();

export const partnerDocuments = pgTable("partner_documents", {
  id: id(),
  partnerId: uuid("partner_id").notNull().references(() => transportPartners.id, { onDelete: "cascade" }),
  vehicleId: uuid("vehicle_id").references(() => partnerVehicles.id, { onDelete: "set null" }),
  docType: text("doc_type").notNull(),
  storage: text("storage").notNull(), // supabase | db
  storagePath: text("storage_path").notNull(), // private bucket key ("" for db storage)
  mime: text("mime").notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  sha256: text("sha256").notNull(),
  verificationStatus: text("verification_status").notNull().default("pending"), // pending | accepted | rejected
  expiryDate: text("expiry_date"),
  reviewedBy: uuid("reviewed_by").references(() => adminUsers.id, { onDelete: "set null" }),
  reviewedAt: timestamp("reviewed_at", { withTimezone: true }),
  createdAt: createdAt(),
}, (t) => [
  index("partner_documents_partner_idx").on(t.partnerId, t.createdAt),
  uniqueIndex("partner_documents_dedupe_uq").on(t.partnerId, t.sha256),
  check("partner_documents_status_chk", sql`${t.verificationStatus} in ('pending','accepted','rejected')`),
]).enableRLS();

/** Fallback private storage when no Supabase Storage key is configured. Never selected in list queries. */
export const partnerFileBlobs = pgTable("partner_file_blobs", {
  documentId: uuid("document_id").primaryKey().references(() => partnerDocuments.id, { onDelete: "cascade" }),
  data: bytea("data").notNull(),
}).enableRLS();

export const partnerActivities = pgTable("partner_activities", {
  id: id(),
  partnerId: uuid("partner_id").notNull().references(() => transportPartners.id, { onDelete: "cascade" }),
  actorId: uuid("actor_id").references(() => adminUsers.id, { onDelete: "set null" }),
  type: text("type").notNull(),
  summary: text("summary").notNull(),
  meta: jsonb("meta"),
  createdAt: createdAt(),
}, (t) => [index("partner_activities_partner_idx").on(t.partnerId, t.createdAt)]).enableRLS();
