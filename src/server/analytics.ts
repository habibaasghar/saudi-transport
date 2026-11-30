import "server-only";
import { randomUUID } from "node:crypto";

/**
 * Server-side GA4 events (Measurement Protocol) for things that happen in the CRM, not on the public site.
 * Needs NEXT_PUBLIC_GA_ID and GA4_API_SECRET (GA4 Admin → Data streams → Measurement Protocol API secrets).
 * Without them nothing is sent. Never includes names, phone numbers, emails or references.
 */
export async function sendPartnerApprovedEvent(category: string) {
  const id = process.env.NEXT_PUBLIC_GA_ID;
  const secret = process.env.GA4_API_SECRET;
  if (!id || !secret || !/^G-[A-Z0-9]{4,}$/.test(id)) return;
  await fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${id}&api_secret=${encodeURIComponent(secret)}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ client_id: `crm.${randomUUID()}`, events: [{ name: "partner_application_approved", params: { category: category.replace(/[^a-z_]/g, "").slice(0, 40) } }] }),
    signal: AbortSignal.timeout(5000),
  });
}
