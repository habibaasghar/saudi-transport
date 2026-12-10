ALTER TYPE "public"."inquiry_status" ADD VALUE 'completed';--> statement-breakpoint
CREATE TABLE "receipts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"reference" text NOT NULL,
	"inquiry_id" uuid NOT NULL,
	"quotation_id" uuid,
	"amount" numeric(12, 2) NOT NULL,
	"currency" text DEFAULT 'SAR' NOT NULL,
	"method" text DEFAULT 'cash' NOT NULL,
	"paid_at" timestamp with time zone DEFAULT now() NOT NULL,
	"note" text,
	"voided_at" timestamp with time zone,
	"created_by" uuid,
	"sent_at" timestamp with time zone,
	"sent_to" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "receipts_amount_chk" CHECK ("receipts"."amount" > 0)
);
--> statement-breakpoint
ALTER TABLE "receipts" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "follow_up_at" text;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "driver_name" text;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "driver_phone" text;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "vehicle_model" text;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "vehicle_plate" text;--> statement-breakpoint
ALTER TABLE "inquiries" ADD COLUMN "completed_at" timestamp with time zone;--> statement-breakpoint
ALTER TABLE "quotations" ADD COLUMN "payment_method" text DEFAULT 'cash' NOT NULL;--> statement-breakpoint
ALTER TABLE "receipts" ADD CONSTRAINT "receipts_inquiry_id_inquiries_id_fk" FOREIGN KEY ("inquiry_id") REFERENCES "public"."inquiries"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "receipts" ADD CONSTRAINT "receipts_quotation_id_quotations_id_fk" FOREIGN KEY ("quotation_id") REFERENCES "public"."quotations"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "receipts" ADD CONSTRAINT "receipts_created_by_admin_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."admin_users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "receipts_reference_uq" ON "receipts" USING btree ("reference");--> statement-breakpoint
CREATE INDEX "receipts_inquiry_idx" ON "receipts" USING btree ("inquiry_id","created_at");--> statement-breakpoint
CREATE INDEX "receipts_paid_idx" ON "receipts" USING btree ("paid_at" DESC NULLS LAST);