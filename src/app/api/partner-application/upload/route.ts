import { NextResponse } from "next/server";
import { DOC_TYPES, sniffMime, UPLOAD, type DocType } from "@/lib/partner";
import { rateLimit } from "@/lib/rate-limit";
import { SITE_URL } from "@/lib/site";
import { errorDetail } from "@/lib/error-detail";
import { allow } from "@/server/services/ratelimit";
import { partnerForUpload, storePartnerDocument } from "@/server/services/partners";

export const runtime = "nodejs";

/**
 * One file per request (multipart: token, docType, vehicleId?, file), after the application is stored.
 * The upload token is single-purpose, expires after 6 hours and only adds files to its own application.
 * The file type is decided from its bytes (JPEG, PNG, WebP or PDF), never from its name or the browser's claim.
 */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(SITE_URL).origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`partner-up:${ip}`, 40, 3600_000)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  const len = Number(request.headers.get("content-length") || 0);
  if (len > UPLOAD.maxBytes + 64 * 1024) return NextResponse.json({ error: "too_large" }, { status: 413 });
  if (!process.env.DATABASE_URL) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  const token = String(form.get("token") || "");
  const docType = String(form.get("docType") || "") as DocType;
  const vehicleId = String(form.get("vehicleId") || "");
  const file = form.get("file");
  if (!(DOC_TYPES as readonly string[]).includes(docType) || !(file instanceof File)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  if (file.size === 0 || file.size > UPLOAD.maxBytes) return NextResponse.json({ error: "too_large" }, { status: 413 });
  if (vehicleId && !/^[0-9a-f-]{36}$/i.test(vehicleId)) return NextResponse.json({ error: "invalid" }, { status: 400 });

  try {
    const partner = await partnerForUpload(token);
    if (!partner) return NextResponse.json({ error: "expired" }, { status: 401 });
    if (!(await allow("partner-upload", partner.id, UPLOAD.maxFiles * 2, 6 * 3600))) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    const bytes = Buffer.from(await file.arrayBuffer());
    const mime = sniffMime(bytes);
    if (!mime) return NextResponse.json({ error: "type" }, { status: 415 });
    const r = await storePartnerDocument(partner.id, { bytes, mime, docType, vehicleId: vehicleId || undefined });
    if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.error === "limit" ? 409 : r.error === "vehicle" ? 400 : 502 });
    return NextResponse.json({ ok: true, ...(r.duplicate ? { duplicate: true } : {}) });
  } catch (err) {
    console.error("[partner-upload] failed:", errorDetail(err));
    return NextResponse.json({ error: "server" }, { status: 502 });
  }
}
