import { NextResponse } from "next/server";
import { adminOrNull } from "@/server/auth/session";
import { pulse } from "@/server/services/bookings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const PRIVATE = { "cache-control": "private, no-store", "x-robots-tag": "noindex, nofollow" };

/** Polled every 20 s by the live badge: new-booking count and the newest booking. */
export async function GET() {
  if (!(await adminOrNull())) return NextResponse.json({ error: "unauthorized" }, { status: 401, headers: PRIVATE });
  return NextResponse.json(await pulse(), { headers: PRIVATE });
}
