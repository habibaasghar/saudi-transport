import { createHash } from "node:crypto";
import { after, NextResponse } from "next/server";
import { normalizePhone, sanitizePartner, validatePartner } from "@/lib/partner";
import { rateLimit } from "@/lib/rate-limit";
import { SITE_URL } from "@/lib/site";
import { errorDetail } from "@/lib/error-detail";
import { allow } from "@/server/services/ratelimit";
import { createPartnerApplication } from "@/server/services/partners";
import { sendPartnerAck, sendPartnerAlert } from "@/server/email/partner-emails";

export const runtime = "nodejs";

const MIN_FILL_MS = 20_000; // a real seven-step application takes minutes; bots post in seconds
const MAX_BODY = 40_000;

/**
 * Transport partner application. The database is the only system of record: without it the API says so (503)
 * and the page shows the WhatsApp fallback. Success is only returned after the transaction commits.
 * Response: { ok, reference, uploadToken, vehicleIds, duplicate? }. Internal ids other than vehicle ids
 * (needed to attach photos to the right vehicle) are never returned.
 */
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(SITE_URL).origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  if (!(request.headers.get("content-type") || "").includes("application/json")) return NextResponse.json({ error: "invalid" }, { status: 415 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`partner:${ip}`, 5, 3600_000)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const text = await request.text();
  if (text.length > MAX_BODY) return NextResponse.json({ error: "too_large" }, { status: 413 });
  let d;
  try {
    d = sanitizePartner(JSON.parse(text));
  } catch {
    d = null;
  }
  if (!d) return NextResponse.json({ error: "invalid" }, { status: 400 });
  // Honeypot and fill-time check: answer like a validation failure so bots learn nothing.
  if (d.website || !d.startedAt || Date.now() - d.startedAt < MIN_FILL_MS) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const errors = validatePartner(d);
  if (Object.keys(errors).length) return NextResponse.json({ error: "validation", fields: errors }, { status: 422 });
  if (!process.env.DATABASE_URL) return NextResponse.json({ error: "not_configured" }, { status: 503 });

  const whatsapp = normalizePhone(d.whatsapp)!;
  try {
    if (!(await allow("partner-ip", ip, 6, 3600)) || !(await allow("partner-phone", whatsapp, 4, 86400))) {
      return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    }
    const ipHash = createHash("sha256").update(ip + (process.env.IP_HASH_SALT || "")).digest("hex").slice(0, 32);
    const r = await createPartnerApplication(d, { ipHash });
    if (!r.duplicate) {
      const input = d;
      const job = async () => {
        const sent = await sendPartnerAlert(input, { reference: r.reference, id: r.id, whatsapp });
        if (!sent) console.error("[partner] alert not delivered for", r.reference);
        if (input.email) await sendPartnerAck(input, { reference: r.reference, id: r.id });
      };
      try { after(job); } catch { await job(); }
    }
    return NextResponse.json({ ok: true, reference: r.reference, uploadToken: r.uploadToken, vehicleIds: r.vehicleIds, ...(r.duplicate ? { duplicate: true } : {}) });
  } catch (err) {
    console.error("[partner] database write failed:", errorDetail(err));
    return NextResponse.json({ error: "server" }, { status: 502 });
  }
}
