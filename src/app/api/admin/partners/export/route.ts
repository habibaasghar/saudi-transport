import { NextResponse } from "next/server";
import { adminOrNull } from "@/server/auth/session";
import { exportPartners } from "@/server/services/partners";
import { PARTNER_STATUSES, type PartnerStatus } from "@/lib/partner";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow" };

/** Cells starting with = + - @ are prefixed so a spreadsheet never runs them as formulas (CSV injection). */
const cell = (v: unknown) => {
  let s = v == null ? "" : v instanceof Date ? v.toISOString() : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** CSV of partners in one status (default: approved). Admin role or higher; every export is audit-logged. */
export async function GET(request: Request) {
  const me = await adminOrNull("admin");
  if (!me) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: PRIVATE });
  const raw = new URL(request.url).searchParams.get("status") || "approved";
  const status = ((PARTNER_STATUSES as readonly string[]).includes(raw) ? raw : "approved") as PartnerStatus;
  const rows = await exportPartners(status, me);
  const head = ["reference", "status", "track", "partnerType", "fullName", "companyName", "whatsapp", "email", "city", "language", "nationwide", "areas", "vehicles", "rateModel", "pricePerKm", "minCharge", "vat", "approvedAt"] as const;
  const csv = [head.join(","), ...rows.map((r) => head.map((h) => cell(r[h])).join(","))].join("\r\n");
  return new NextResponse(`﻿${csv}\r\n`, {
    headers: { ...PRIVATE, "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="ridesaudi-partners-${status}-${new Date().toISOString().slice(0, 10)}.csv"` },
  });
}
