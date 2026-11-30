import { NextResponse } from "next/server";
import { adminOrNull } from "@/server/auth/session";
import { getDocument } from "@/server/services/partners";
import { readBlob, signedUrl } from "@/server/storage/partner-files";
import { db, schema } from "@/server/db/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow", "x-content-type-options": "nosniff" };

/**
 * A partner photo or document, for signed-in CRM staff only. Supabase files: a 120-second signed URL (redirect).
 * Database files: streamed here. Opening a file in full (?open=1) is written to the audit log; thumbnails are not.
 */
export async function GET(request: Request, ctx: { params: Promise<{ id: string }> }) {
  const me = await adminOrNull();
  if (!me) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: PRIVATE });
  const { id } = await ctx.params;
  const doc = await getDocument(id);
  if (!doc) return NextResponse.json({ error: "not_found" }, { status: 404, headers: PRIVATE });
  if (new URL(request.url).searchParams.get("open") === "1") {
    await db().insert(schema.auditLogs).values({ actorId: me.id, actorEmail: me.email, action: "partner.document.open", entity: "partner_document", entityId: doc.id, after: { partnerId: doc.partnerId, docType: doc.docType } });
  }
  if (doc.storage === "supabase") {
    try {
      return NextResponse.redirect(await signedUrl(doc.storagePath), { status: 302, headers: PRIVATE });
    } catch {
      return NextResponse.json({ error: "storage" }, { status: 502, headers: PRIVATE });
    }
  }
  const bytes = await readBlob(doc.id);
  if (!bytes) return NextResponse.json({ error: "not_found" }, { status: 404, headers: PRIVATE });
  return new NextResponse(new Uint8Array(bytes), {
    headers: {
      ...PRIVATE,
      "content-type": doc.mime,
      "content-disposition": `inline; filename="${doc.docType}-${doc.id.slice(0, 8)}.${doc.mime === "application/pdf" ? "pdf" : doc.mime.split("/")[1]}"`,
      // A PDF opened from here cannot run scripts against the CRM origin.
      "content-security-policy": "sandbox; default-src 'none'; img-src 'self'; style-src 'unsafe-inline'",
    },
  });
}
