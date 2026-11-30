import "server-only";
import { eq } from "drizzle-orm";
import { db, schema } from "../db/client";

/**
 * Private storage for partner photos and documents. Nothing here is ever public:
 *  - Supabase Storage (preferred): a PRIVATE bucket, written with the service-role key; admins get a 120-second signed URL.
 *    Needs SUPABASE_SERVICE_ROLE_KEY and SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL); bucket name PARTNER_DOCS_BUCKET
 *    (default "partner-documents"), created as private in the Supabase dashboard.
 *  - Database fallback: bytes in partner_file_blobs (RLS on, no policies), streamed only through the admin route.
 *    Used when no service key is configured, so uploads still work; images are resized in the browser to stay small.
 */
const BUCKET = process.env.PARTNER_DOCS_BUCKET || "partner-documents";
const base = () => (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "");
const key = () => process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export const storageMode = (): "supabase" | "db" => (base() && key() ? "supabase" : "db");

const headers = () => ({ authorization: `Bearer ${key()}`, apikey: key() });
const encPath = (p: string) => p.split("/").map(encodeURIComponent).join("/");

export async function putObject(path: string, bytes: Buffer, mime: string): Promise<void> {
  const res = await fetch(`${base()}/storage/v1/object/${BUCKET}/${encPath(path)}`, {
    method: "POST",
    headers: { ...headers(), "content-type": mime, "x-upsert": "false", "cache-control": "no-store" },
    body: new Uint8Array(bytes),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`storage upload ${res.status}: ${(await res.text().catch(() => "")).slice(0, 200)}`);
}

export async function signedUrl(path: string, seconds = 120): Promise<string> {
  const res = await fetch(`${base()}/storage/v1/object/sign/${BUCKET}/${encPath(path)}`, {
    method: "POST",
    headers: { ...headers(), "content-type": "application/json" },
    body: JSON.stringify({ expiresIn: seconds }),
    signal: AbortSignal.timeout(10_000),
  });
  const body = (await res.json().catch(() => ({}))) as { signedURL?: string };
  if (!res.ok || !body.signedURL) throw new Error(`storage sign ${res.status}`);
  return `${base()}/storage/v1${body.signedURL}`;
}

export async function removeObjects(paths: string[]): Promise<void> {
  if (!paths.length || storageMode() !== "supabase") return;
  await fetch(`${base()}/storage/v1/object/${BUCKET}`, {
    method: "DELETE",
    headers: { ...headers(), "content-type": "application/json" },
    body: JSON.stringify({ prefixes: paths }),
    signal: AbortSignal.timeout(15_000),
  }).catch(() => undefined);
}

export async function readBlob(documentId: string): Promise<Buffer | null> {
  const [row] = await db().select({ data: schema.partnerFileBlobs.data }).from(schema.partnerFileBlobs)
    .where(eq(schema.partnerFileBlobs.documentId, documentId)).limit(1);
  return row ? Buffer.from(row.data) : null;
}
