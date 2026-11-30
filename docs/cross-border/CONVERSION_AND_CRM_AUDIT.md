# Conversion and CRM audit (2026-11-30)

## Lead pipeline (code review of `src/app/api/enquiry/route.ts`)
- The `inquiries` table is the system of record. A lead is written **at submission time** (`createInquiry`), not when an admin opens a page. The visitor sees success only after the row is committed, or after another channel (email/webhook) accepted it. Otherwise a 502 with a WhatsApp fallback carrying all typed details.
- Duplicate protection: client `sendingRef` guard + server-side idempotent `createInquiry` (tested: 6 concurrent identical submissions → 1 row, in `tests/inquiry.test.ts`, needs DATABASE_URL).
- Spam: honeypot, minimum fill time (3 s full / 1.5 s quick), per-IP and per-contact rate limits.
- Alert email (Resend/SMTP) and customer acknowledgement are sent after the response, outcome logged in `email_logs`.
- Live tests on earlier deploys: RS-2611-0004, -0006..8, -0017, -0030 accepted; owner confirmed the alert email arrived.

## Form fields vs the brief
| Brief field | Present |
|---|---|
| Pickup city/address, destination | Yes (free text, pre-filled per route) |
| Date, time | Yes |
| One way / return + return date & time | Yes |
| Passengers, luggage, small bags, child seats | Yes |
| Preferred vehicle | Yes (sedan, Prado, GMC Yukon, Suburban, Tahoe, Staria, luxury SUV, other) |
| Additional requirements | Yes; **new** cross-border prompt asks for nationalities/residency and border/flight times |
| Name, WhatsApp number | Yes |
| Email | Required on full form (quotation PDF is emailed); quick form is WhatsApp-only |

## Changes made in this pass
1. **New service "Cross-border transfer (UAE, Qatar, Bahrain, Kuwait)"** (`crossborder`) in `formServiceKeys`; all 15 cross-border pages pre-select it. CRM rows now carry `service_key = crossborder`, so cross-border leads can be filtered without reading notes. No DB migration needed (`service_key` is text).
2. **Cross-border notes prompt + hint** (EN/AR) when that service is selected.
3. **Route-aware cross-border WhatsApp template** in the hero CTA: "Hi RideSaudi, I need a private cross-border car from {Al Ahsa (Hofuf) to Doha, Qatar} on [date], [number] passengers, [number] large bags, vehicle: [GMC Yukon / Suburban / Staria / sedan / not sure]. Passenger nationalities: [..]. One way or return: [..]." Arabic equivalent on `/ar/`. After a form submission the follow-up WhatsApp message already includes reference, route, date, time and passengers.
4. **`page_group` and `language` added to every analytics event** (`cross_border`, `route`, `airport`, `city`, `umrah`, `vehicle`, `guide`, `home`, `other`). GA4 can now report `generate_lead`, `quote_form_submit`, `whatsapp_click` for cross-border pages alone. No PII is sent.

## Event map vs the brief
| Brief event | Implemented as |
|---|---|
| generate_lead | `generate_lead` (once per session, only after backend accepted) |
| quote_request_submit | `quote_form_submit` / `quick_form_submit` (+ `quote_request`) |
| whatsapp_click | `whatsapp_click` |
| phone_click | `phone_click` (no tel: links by owner rule; `phone_copy` instead) |
| booking_form_start | `quote_form_start` |
| booking_form_submit | `quote_form_success` / `form_submit` |
| vehicle_selection / route_selection | not added: low value vs. the `page_path` + `page_group` already on every event; vehicle choice is in the CRM row |

## Tests run
- Unit/content tests: 79 passed; 10 DB tests skipped/failing locally because this worktree has no `DATABASE_URL` (unchanged code paths).
- Production build passed; rendered HTML confirms `crossborder` pre-selected and the WhatsApp template.
- **Not done:** a live form submission on production for this branch (not deployed). After deploy, submit one test with `?rs_test=1` and name "TEST Claude – please ignore", then check the CRM row shows `crossborder`.

## Open conversion gaps (owner input needed)
- No published prices on any cross-border route (largest gap vs competitors).
- Live `/admin` returns 500 until `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` are set in Vercel. Leads are still stored and emailed; only the admin UI is down.
- Customer acknowledgement email arrival still unconfirmed by the owner.
