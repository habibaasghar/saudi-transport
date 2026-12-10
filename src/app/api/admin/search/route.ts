import { NextResponse } from "next/server";
import { adminOrNull } from "@/server/auth/session";
import { searchAll } from "@/server/services/bookings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow" };

/** Global search (Ctrl+K) for signed-in CRM staff. */
export async function GET(request: Request) {
  if (!(await adminOrNull())) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: PRIVATE });
  const q = (new URL(request.url).searchParams.get("q") ?? "").trim().slice(0, 60);
  if (q.length < 2) return NextResponse.json({ bookings: [], customers: [], quotes: [] }, { headers: PRIVATE });
  return NextResponse.json(await searchAll(q), { headers: PRIVATE });
}
