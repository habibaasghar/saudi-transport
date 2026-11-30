# Jordan pages: conversion and measurement audit (2026-11-30)

## Customer journey (tested on a local production build, Arabic, 375 px mobile, `?rs_test=1`)

1. A route page opens with H1, a short Arabic/English answer, **Get a quote** and a **WhatsApp** button. The hero WhatsApp text names the route and asks for date, passengers, bags, vehicle, nationalities and one way/return (cross-border template).
2. The quick quote ("3 fields") is prefilled with the route, e.g. "أملج إلى العقبة، الأردن" (Umluj to Aqaba, Jordan).
3. The full form is prefilled with service = cross-border, pickup and destination. Fields: one way / round trip (+ return date and time), date, time, passengers, large and small bags, child seats, vehicle cards (Not sure, Sedan, Prado, GMC Yukon, Suburban, Tahoe, Staria, Luxury/VIP, Larger group), name, **WhatsApp or phone**, email, notes (cross-border hint: nationalities, visa/residency).
4. Validation: tested. A round trip without a return time stays on step 1 and shows a field error.
5. Submit: locally the API has no database, so the form showed its honest "online requests unavailable, send the same details on WhatsApp" message plus a WhatsApp button. The button text was checked and contains the route, date and time, 4 passengers, 5 bags, round trip with return date and time, and the vehicle.

**Not tested here:** a successful submission into the CRM. That needs the production database. Doing it now would write to production, which the brief rules out. After deploy, send one live test lead with `?rs_test=1` from `/en/services/intercity-transfers/duba-to-aqaba/` and check that the CRM row (service `crossborder`) shows the rate-card panel.

## Changes made in Stage 2

| Gap found | Fix |
|---|---|
| WhatsApp text after a successful submit omitted trip type, return date, bags and vehicle, so customers had to retype them | Added to `whatsappFollowUp` and `whatsappFallback` (EN + AR); vehicle shown by its localized card name |
| Arabic WhatsApp text used a Latin comma | Locale-aware separator |
| Form events did not carry the vehicle choice | `vehicle` param added to `quote_form_submit` and `quote_form_success` (a category such as "GMC Yukon", never personal data) |
| Jordan was missing from the cross-border service label | Label now lists Jordan (EN + AR) |
| Jordan pages used the generic intercity service | Switched to `crossborder`, so CRM leads, the form hint and the WhatsApp template are cross-border |

## GA4 / GTM events: what exists and how the brief's events map

| Brief asks for | Existing equivalent (no duplicate created) | How to read it |
|---|---|---|
| `jordan_route_view` | GA4 automatic `page_view` | Exploration filtered on page path matching `/(tabuk-to-amman|tabuk-to-aqaba|neom-to-aqaba|riyadh-to-amman|duba-to-aqaba|umluj-to-aqaba|cross-border-transfers/jordan)/` |
| `quote_form_start` | Exists | Every event also carries `page_group` (Jordan routes = `cross_border`, from the live cross-border pass) and `page_path` |
| `quote_form_submit` | Exists, now with `vehicle` and `trip_type` | |
| Successful lead | `quote_form_success` + `generate_lead` (once per session) | Use `generate_lead` as the GA4 key event |
| `whatsapp_click` | Exists | Filter by `page_path` / `page_group` |
| `vehicle_preference_selected` | Not a separate event: `vehicle` param on submit/success | Register `vehicle` as a custom dimension in GA4 (Admin → Custom definitions) |
| `booking_confirmed` | **Not a page event by design**: a confirmation happens in the CRM | Source of truth = CRM status `booked` / quotation `accepted`. Sending it to GA4 needs the Measurement Protocol API secret (owner decision) |

## Acquisition report to run every 2 weeks (customers, not pages)

| Metric | Source |
|---|---|
| Jordan page sessions by page and language | GA4 `page_view` + path filter |
| WhatsApp clicks, form starts, `generate_lead` per Jordan page | GA4 events + `page_path` |
| Vehicle mix of Jordan leads | GA4 `vehicle` dimension; CRM vehicle preference |
| Jordan inquiries → quoted → accepted/booked, revenue and margin | CRM (service `crossborder`, route text); margin from the rate-card activity log |
| AI-assistant referrals (`chatgpt.com` etc.) | GA4 session source; the sister site got 6 of 19 Jordan leads from chatgpt.com |
| Search impressions, clicks and positions for Jordan queries | GSC, query regex `amman|aqaba|jordan|haql|neom|duba|umluj|عمان|العقبة|الاردن|حقل|ضباء|أملج` |
