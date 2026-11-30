CREATE TYPE "public"."partner_status" AS ENUM('new', 'pending_review', 'documents_required', 'under_verification', 'approved', 'rejected', 'suspended');--> statement-breakpoint
CREATE TABLE "partner_activities" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"partner_id" uuid NOT NULL,
	"actor_id" uuid,
	"type" text NOT NULL,
	"summary" text NOT NULL,
	"meta" jsonb,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "partner_activities" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "partner_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"partner_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"doc_type" text NOT NULL,
	"storage" text NOT NULL,
	"storage_path" text NOT NULL,
	"mime" text NOT NULL,
	"size_bytes" integer NOT NULL,
	"sha256" text NOT NULL,
	"verification_status" text DEFAULT 'pending' NOT NULL,
	"expiry_date" text,
	"reviewed_by" uuid,
	"reviewed_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "partner_documents_status_chk" CHECK ("partner_documents"."verification_status" in ('pending','accepted','rejected'))
);
--> statement-breakpoint
ALTER TABLE "partner_documents" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "partner_file_blobs" (
	"document_id" uuid PRIMARY KEY NOT NULL,
	"data" "bytea" NOT NULL
);
--> statement-breakpoint
ALTER TABLE "partner_file_blobs" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "partner_operating_areas" (
	"partner_id" uuid NOT NULL,
	"city" text NOT NULL,
	CONSTRAINT "partner_operating_areas_partner_id_city_pk" PRIMARY KEY("partner_id","city")
);
--> statement-breakpoint
ALTER TABLE "partner_operating_areas" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "partner_pricing" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"partner_id" uuid NOT NULL,
	"vehicle_id" uuid,
	"rate_model" text NOT NULL,
	"price_per_km" numeric(9, 2),
	"min_charge" numeric(10, 2),
	"city_rates" text,
	"return_pricing" text,
	"loading_charges" text,
	"waiting_charges" text,
	"vat_status" text NOT NULL,
	"can_invoice" boolean,
	"lowest_quote" text,
	"notes" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "partner_pricing" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "partner_vehicles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"partner_id" uuid NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"category" text NOT NULL,
	"make" text NOT NULL,
	"model" text,
	"year" integer,
	"quantity" integer DEFAULT 1 NOT NULL,
	"registration_type" text,
	"registration_expiry" text,
	"ownership" text NOT NULL,
	"plate_number" text,
	"condition" text,
	"seats" integer,
	"payload_tonnes" numeric(7, 2),
	"deck_length_m" numeric(6, 2),
	"deck_width_m" numeric(6, 2),
	"axles" integer,
	"hydraulic" boolean,
	"loading" text,
	"recovery_type" text,
	"car_capacity" integer,
	"attachments" text,
	"specs" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "partner_vehicles_qty_chk" CHECK ("partner_vehicles"."quantity" between 1 and 500)
);
--> statement-breakpoint
ALTER TABLE "partner_vehicles" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "transport_partners" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reference" text NOT NULL,
	"track" text NOT NULL,
	"partner_type" text NOT NULL,
	"full_name" text NOT NULL,
	"company_name" text,
	"cr_number" text,
	"whatsapp" text NOT NULL,
	"alt_phone" text,
	"email" text,
	"city" text NOT NULL,
	"preferred_language" text NOT NULL,
	"operating_card" text,
	"locale" text DEFAULT 'en' NOT NULL,
	"status" "partner_status" DEFAULT 'new' NOT NULL,
	"contact_verified_at" timestamp with time zone,
	"contact_verified_by" uuid,
	"documents_reviewed_at" timestamp with time zone,
	"documents_reviewed_by" uuid,
	"vehicle_verified_at" timestamp with time zone,
	"vehicle_verified_by" uuid,
	"approved_at" timestamp with time zone,
	"nationwide" boolean DEFAULT false NOT NULL,
	"intercity" boolean,
	"trip_types" text,
	"availability" text,
	"urgent" boolean,
	"routes" text,
	"other_areas" text,
	"consent" jsonb NOT NULL,
	"source_page" text,
	"attribution" jsonb,
	"idempotency_key" text,
	"ip_hash" text,
	"upload_token_hash" text,
	"upload_expires_at" timestamp with time zone,
	"submission_count" integer DEFAULT 1 NOT NULL,
	"last_submitted_at" timestamp with time zone DEFAULT now() NOT NULL,
	"deleted_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "transport_partners_track_chk" CHECK ("transport_partners"."track" in ('heavy','passenger'))
);
--> statement-breakpoint
ALTER TABLE "transport_partners" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "partner_activities" ADD CONSTRAINT "partner_activities_partner_id_transport_partners_id_fk" FOREIGN KEY ("partner_id") REFERENCES "public"."transport_partners"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "partner_activities" ADD CONSTRAINT "partner_activities_actor_id_admin_users_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."admin_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "partner_documents" ADD CONSTRAINT "partner_documents_partner_id_transport_partners_id_fk" FOREIGN KEY ("partner_id") REFERENCES "public"."transport_partners"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "partner_documents" ADD CONSTRAINT "partner_documents_vehicle_id_partner_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."partner_vehicles"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "partner_documents" ADD CONSTRAINT "partner_documents_reviewed_by_admin_users_id_fk" FOREIGN KEY ("reviewed_by") REFERENCES "public"."admin_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "partner_file_blobs" ADD CONSTRAINT "partner_file_blobs_document_id_partner_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."partner_documents"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "partner_operating_areas" ADD CONSTRAINT "partner_operating_areas_partner_id_transport_partners_id_fk" FOREIGN KEY ("partner_id") REFERENCES "public"."transport_partners"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "partner_pricing" ADD CONSTRAINT "partner_pricing_partner_id_transport_partners_id_fk" FOREIGN KEY ("partner_id") REFERENCES "public"."transport_partners"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "partner_pricing" ADD CONSTRAINT "partner_pricing_vehicle_id_partner_vehicles_id_fk" FOREIGN KEY ("vehicle_id") REFERENCES "public"."partner_vehicles"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "partner_vehicles" ADD CONSTRAINT "partner_vehicles_partner_id_transport_partners_id_fk" FOREIGN KEY ("partner_id") REFERENCES "public"."transport_partners"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transport_partners" ADD CONSTRAINT "transport_partners_contact_verified_by_admin_users_id_fk" FOREIGN KEY ("contact_verified_by") REFERENCES "public"."admin_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transport_partners" ADD CONSTRAINT "transport_partners_documents_reviewed_by_admin_users_id_fk" FOREIGN KEY ("documents_reviewed_by") REFERENCES "public"."admin_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "transport_partners" ADD CONSTRAINT "transport_partners_vehicle_verified_by_admin_users_id_fk" FOREIGN KEY ("vehicle_verified_by") REFERENCES "public"."admin_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "partner_activities_partner_idx" ON "partner_activities" USING btree ("partner_id","created_at");--> statement-breakpoint
CREATE INDEX "partner_documents_partner_idx" ON "partner_documents" USING btree ("partner_id","created_at");--> statement-breakpoint
CREATE UNIQUE INDEX "partner_documents_dedupe_uq" ON "partner_documents" USING btree ("partner_id","sha256");--> statement-breakpoint
CREATE INDEX "partner_operating_areas_city_idx" ON "partner_operating_areas" USING btree ("city");--> statement-breakpoint
CREATE INDEX "partner_pricing_partner_idx" ON "partner_pricing" USING btree ("partner_id");--> statement-breakpoint
CREATE INDEX "partner_vehicles_partner_idx" ON "partner_vehicles" USING btree ("partner_id","position");--> statement-breakpoint
CREATE INDEX "partner_vehicles_category_idx" ON "partner_vehicles" USING btree ("category");--> statement-breakpoint
CREATE UNIQUE INDEX "transport_partners_reference_uq" ON "transport_partners" USING btree ("reference");--> statement-breakpoint
CREATE UNIQUE INDEX "transport_partners_idem_uq" ON "transport_partners" USING btree ("idempotency_key") WHERE "transport_partners"."idempotency_key" is not null;--> statement-breakpoint
CREATE UNIQUE INDEX "transport_partners_upload_uq" ON "transport_partners" USING btree ("upload_token_hash") WHERE "transport_partners"."upload_token_hash" is not null;--> statement-breakpoint
CREATE INDEX "transport_partners_whatsapp_idx" ON "transport_partners" USING btree ("whatsapp");--> statement-breakpoint
CREATE INDEX "transport_partners_status_created_idx" ON "transport_partners" USING btree ("status","created_at" DESC NULLS LAST);