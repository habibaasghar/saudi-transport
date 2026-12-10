import { NextResponse } from "next/server";
import { adminOrNull } from "@/server/auth/session";
import { getReceipt } from "@/server/services/bookings";
import { receiptFilename, receiptPdfData, renderReceiptPdf } from "@/server/pdf/receipt";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow" };

/** Receipt PDF (PAID stamp) for signed-in CRM staff only. ?download=1 saves it, otherwise it opens in the browser. */
export async function GET(request: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!(await adminOrNull())) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: PRIVATE });
  const { id } = await ctx.params;
  const b = await getReceipt(id);
  if (!b) return NextResponse.json({ error: "not_found" }, { status: 404, headers: PRIVATE });
  const pdf = await renderReceiptPdf(receiptPdfData(b));
  const download = new URL(request.url).searchParams.get("download") === "1";
  return new NextResponse(new Uint8Array(pdf), {
    headers: { ...PRIVATE, "content-type": "application/pdf", "content-disposition": `${download ? "attachment" : "inline"}; filename="${receiptFilename(b.receipt.reference)}"` },
  });
}
