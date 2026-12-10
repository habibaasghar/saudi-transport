# GA4 tracking audit and setup instructions

Read 2026-12-10. Property: ridesaudi.com, account 417497859, property 565896007, one web stream ("Ride Saudi").
Rule followed: nothing in GA4, GTM or production was changed. This file lists what exists and exactly what to switch on.

## 1. How events reach GA4 (verified)

- The live page loads only the Google Tag Manager container `GTM-NB9KHHW4` (two script tags, no direct `G-` id; `NEXT_PUBLIC_GA_ID` is empty in production).
- `src/components/GoogleTag.tsx` defines `window.gtag` as a dataLayer push. Every event is sent by `track()` in `src/lib/analytics.ts` as `gtag("event", name, params)`.
- **Evidence the pipeline works:** GA4, Admin, Events, "Recent events" (last 28 days) lists 24 events including every custom event below. So the container forwards them to the GA4 stream.
- **The only missing step:** the Key events tab holds three default placeholders (`close_convert_lead`, `purchase`, `qualify_lead`, all "No stream data detected"). None of the site's events is marked as a key event, which is why Home shows "Key events 0".

## 2. Event inventory against what you asked for

| Event you asked for | In code? | Seen in GA4 (28 days)? | Fires when | Verdict |
|---|---|---|---|---|
| `whatsapp_click` | Yes, `Analytics.tsx`, every `wa.me` link, params `location` (header/footer/floating/sticky_bar/content), `service`, `language` | Yes | Click on any WhatsApp link, site-wide | Mark as key event. It is contact intent, not a booking. |
| `generate_lead` | Yes, `trackLead()` in `analytics.ts`, from the full form, quick form and heavy forms | Yes | Backend accepted an enquiry. Once per browser session (sessionStorage flag) | **The main conversion. Mark as key event.** |
| `quote_request` | Yes, full quote form (`EnquiryForm`) and heavy quote form only | Yes | After the backend accepted the same enquiry that fires `generate_lead` | Subset of `generate_lead`. Do not count both as conversions. |
| `form_submit` | Yes, full quote form only (`EnquiryForm.tsx:169`) | Yes | Same moment as `quote_request` | Subset of `generate_lead`. Same advice. |
| `phone_click` | Code exists (`tel:` link click) | **No** | Never: the site has no `tel:` links, because the number is WhatsApp-only by design | Do not mark. It cannot fire. Use `phone_copy` if you want a call-intent signal. |

Other events found in the code and in GA4: `quote_form_view`, `quote_form_start`, `quote_form_step`, `quote_form_submit` (attempt), `quote_form_success` (accepted), `quick_form_submit`, `inquiry_complete`, `inquiry_incomplete`, `vehicle_selection`, `quote_cta_click` (mobile sticky bar), `route_page_view`, `form_error`, `quote_submission_error` (backend refused), `partner_*`, `phone_copy`, `email_click`.
GA4 also reports its own `click`, `form_start`, `first_visit`, `scroll`, `user_engagement`, `page_view`, `session_start`.

### Gaps and risks found in the code
1. **Quick forms** (the hero quote box on route pages and guides, and the heavy quick form) emit `quick_form_submit` and `generate_lead` but not `form_submit` or `quote_request`. That is why `generate_lead` is the only complete lead counter. Do not use `form_submit` as the conversion.
2. `generate_lead` is deduplicated once per browser session on purpose; two separate enquiries from the same session count once. Count real enquiries in the CRM for the true number.
3. Visits with `?rs_test=1` send nothing, so owner tests do not pollute GA4. Use that parameter for every test.
4. `phone_click` can never fire (no `tel:` links). Not a bug; the business takes WhatsApp only.
5. Parameters (`page_group`, `location`, `service`, `vehicle`, `form`, `language`) are sent but are not visible in reports until registered as custom dimensions (step B below).
6. Unverified: whether any `generate_lead` in the last 28 days was a real customer. GA4 shows the event name only. Compare with the CRM (/admin) before reporting leads.

## 3. Exact GA4 configuration (you do this; about 5 minutes)

### A. Mark key events
GA4, Admin (gear, bottom left), Data display, **Events**, tab **Recent events**. Click the star in the "Mark as key event" column for:
1. `generate_lead` (primary conversion)
2. `whatsapp_click` (contact intent; keep it separate in reporting from real leads)

Optional, only if you want them reported separately and understand they duplicate `generate_lead`: `quote_request`, `form_submit`.
Do not mark: `phone_click` (cannot fire), `quote_form_start`, `page_view`, anything with `partner_` (that is supply-side).
Remove the three default placeholders (`close_convert_lead`, `purchase`, `qualify_lead`) from the Key events tab if you like; they are unused.

### B. Register the custom dimensions
Admin, Data display, **Custom definitions**, Create custom dimension (scope **Event**), one for each:

| Dimension name | Event parameter |
|---|---|
| Page group | `page_group` |
| Click location | `location` |
| Service | `service` |
| Vehicle | `vehicle` |
| Form | `form` |
| Site language | `language` |

Data appears from the day you create them; it is not backfilled.

### C. Link Search Console
Admin, Product links, **Search Console links**, Link, choose `ridesaudi.com`, select the web stream. Then Reports, Search Console collection shows queries and landing pages next to engagement.

### D. Test before trusting it
1. Open `https://www.ridesaudi.com/en/` normally (without `?rs_test=1`) in a private window.
2. GA4, Admin, **DebugView**, or Reports, Realtime, shows the events within a minute.
3. Tap the WhatsApp button: `whatsapp_click` should appear with `location` and `service`.
4. Submit a test enquiry only if you accept it will count (or add `?rs_test=1` to prove it is suppressed). Mark it as a test in the CRM.

## 4. Optional GTM check (needs GTM access, not available this session)
In GTM Preview for `GTM-NB9KHHW4` confirm the Google tag fires on all pages and that `gtag("event")` pushes appear. The 24 events in GA4 already prove this works; the check is only needed if you later want GTM triggers or Google Ads conversion tags.

## 5. After setup: what to read, and when
- After 7 days: Reports, Engagement, Events: `generate_lead` count by `page_group` and `service`.
- Reports, Acquisition, Traffic acquisition with the key-event column: organic search to leads.
- Never report `whatsapp_click` as a lead. A WhatsApp tap is intent; a confirmed booking is a CRM status.
