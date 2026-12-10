# GA4 addendum, 2026-12-10

Owner decision: mark only `generate_lead` and `whatsapp_click` as key events. Do not mark `quote_request` or `form_submit` (subsets of `generate_lead`). Do not change other GA4 settings without approval. Main audit: `GA4-TRACKING-SETUP.md`.

## Verified on the live site (no code changes)
- On a route page (madinah-to-alula) every one of the 7 WhatsApp links (header, mobile menu, hero, content, footer, floating button, sticky bar) pushes exactly **one** `whatsapp_click` per click, with `page_group`, `page_path`, `language`, `location`, `service`. No duplicates. The listener is registered once in the layout and removed on unmount.
- `generate_lead` is sent only from `trackLead()`, after the backend accepted the enquiry. The full form has a double-submit guard (`sendingRef`) and the four forms each call `trackLead` once.
- A live form submission was not tested on purpose: it would create a real lead in the CRM and send an alert email.
- Side effect: the verification clicks sent about 9 real `whatsapp_click` events to production on 2026-12-10, before the key event was marked, so they will not count as conversions. Use `?rs_test=1` for future tests (it suppresses all events).

## Does once-per-session undercount real leads?
Yes, in one case: a visitor who sends two different enquiries in the same browser tab session (for example Jeddah to Makkah, later Riyadh to Dammam) creates two accepted enquiries but one `generate_lead`. The suppression is deliberate (a quick quote followed by the full form is one intent). It uses `sessionStorage`, so it resets when the tab closes, not on GA's 30-minute session boundary.
How to measure the gap without a code change: `inquiry_complete` and `inquiry_incomplete` fire for **every** accepted enquiry. Compare `generate_lead` with their sum in Explore; the CRM reference count is the final truth. Changing the dedupe key to the enquiry reference would double count the quick-then-full flow, so it is not recommended until the gap is measured.

## Reporting groups (`page_group`, already sent on every event)
| Report group | page_group | URL prefix |
|---|---|---|
| Route pages | `route` | /services/intercity-transfers/ (domestic) |
| Airport transfer pages | `airport` | /services/airport-transfers/ |
| Cross-border pages | `cross_border` | /services/cross-border-transfers/ and intercity routes to Qatar, Bahrain, UAE, Kuwait, Jordan, Oman |
| City pages | `city` | /services/city-transport/ |
| Blog/guides | `guide` | /blog/ |

Local change (not deployed): `pageGroup()` in `src/lib/analytics.ts` also returns `tourism`, `event_group`, `chauffeur`, `heavy` and `partner`, instead of putting them in `other`. Unit test: `tests/page-group.test.ts`. Until deployed, those pages report as `other`.

## GA4 configuration to apply (needs a signed-in GA4 session)
1. Admin, Events: mark `generate_lead` and `whatsapp_click` as key events. Nothing else.
2. Admin, Custom definitions: create an event-scoped custom dimension `page_group` (event parameter `page_group`). `service`, `location`, `language` are optional. Dimensions fill only from the day they are registered.
3. Check Realtime (filter by event name) and DebugView.

## Status: applied 2026-12-10 (owner signed in; only these changes were made)
- Key events: `generate_lead` and `whatsapp_click` marked. Key events list now: close_convert_lead, generate_lead, purchase, qualify_lead, whatsapp_click (the other three are Google placeholders with no data). `quote_request` and `form_submit` were not marked.
- Custom dimension: "Page group", scope Event, parameter `page_group`, created 10 Dec 2026. It fills from this date only; the values `tourism`, `event_group`, `chauffeur`, `heavy`, `partner` appear only after the local pageGroup change is deployed.
- Realtime: 8 `whatsapp_click` events arrived for the 8 test clicks (one each, no duplicates). They were sent before the key event was marked, so Realtime showed no key events yet.
- DebugView: not used. It needs a debug-flagged device, and the site sends no `debug_mode`. Realtime event counts gave the same duplicate check.
- No other GA4 setting was changed (no Search Console link, no other dimensions).
- To read it: Reports, Engagement, Events, add the secondary dimension "Page group", or Explore with Page group as rows and Key events as values. Allow 24 to 48 hours for the dimension to appear in standard reports.
