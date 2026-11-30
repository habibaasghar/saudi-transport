# Jordan Stage 1 + 2 — production readiness (2026-11-30)

## RESULT: READY AFTER BUSINESS CONFIRMATION

The code is production-safe: build, typecheck and indexability pass; there is no price exposure; existing URLs are unchanged. What is missing is operational, not technical. Nobody has confirmed how the border is handled or what the vendor's prices include. Deploying now would bring enquiries we cannot yet quote with confidence on six of the seven corridors. The one exception is Tabuk ⇄ Aqaba, which was already completed and paid once at 1,000 SAR.

---

## 1. Branch and history

| Check | Result |
|---|---|
| Branch | `claude/jordan-seo-cluster` |
| Commits on top of main | `ec6b183` Stage 1, `237fa14` Stage 2 (+ this audit commit) |
| Based on latest `vercel-repo/main` | Yes, `88ac9ae` (fetched 2026-11-30). No commits on main are missing from the branch |
| Conflicts | None (Stage 1 was rebased over the cross-border pass and resolved by hand) |
| Working tree | Clean |
| Files outside the Jordan scope | `src/components/EnquiryForm.tsx` and `messages/{en,ar}.json`: the WhatsApp follow-up/fallback text now includes trip type, return date, bags and vehicle, and form events carry `vehicle`. **This applies to every page on the site**, not only Jordan. It was tested in Arabic on mobile. `src/lib/schema.ts`: `areaServed` adds Jordan only on Jordan pages. Admin CRM inquiry page, `crm.ts`: internal rate-card panel and margin logging. No other feature was touched; no migration; no env change. |
| Production | Not modified. Jordan URLs return 404 live (correct, not deployed). |

## 2. Jordan cluster (local production build, every URL)

All 14 URLs: **200**, `index, follow`, self-canonical, reciprocal hreflang en/ar/x-default, in the sitemap with lastmod 2026-11-30, in `/llms.txt`, schema WebPage + Service + BreadcrumbList + FAQPage + Organization, **no price text**, outbound and return sections present.

| Page | Contextual inlinks (EN/AR) | Directions covered |
|---|---|---|
| /services/cross-border-transfers/jordan/ | 8 / 8 | Saudi → Jordan and Jordan → Saudi sections |
| /services/intercity-transfers/tabuk-to-amman/ | 4 / 4 | "Tabuk to Amman" + "Amman to Tabuk" sections |
| /services/intercity-transfers/tabuk-to-aqaba/ | 6 / 6 | both |
| /services/intercity-transfers/neom-to-aqaba/ | 6 / 6 | both (+ Haql) |
| /services/intercity-transfers/riyadh-to-amman/ | 4 / 4 | both |
| /services/intercity-transfers/duba-to-aqaba/ | 5 / 5 | both |
| /services/intercity-transfers/umluj-to-aqaba/ | 4 / 4 | both |

Site-wide indexability audit: 438 URLs, every bucket 0. Closest-page similarity 0.23–0.30 (target < 0.30).

## 3. Pricing (internal only)

Verified by `tests/rate-card.test.ts` (8 tests, all pass): every route in **both directions**, one way and round trip.

| Route | Vendor OW / RT | Selling OW / RT | Margin OW / RT |
|---|---|---|---|
| NEOM ⇄ Aqaba | 700 / 1,400 | **900 / 1,800** | 200 / 400 |
| Tabuk ⇄ Aqaba | 700 / 1,400 | **900 / 1,800** | 200 / 400 |
| Duba ⇄ Aqaba | 1,000 / 2,000 | **1,200 / 2,400** | 200 / 400 |
| Umluj ⇄ Aqaba | 1,200 / 2,400 | **1,400 / 2,800** | 200 / 400 |

- "Dubai" never matches Duba; Riyadh–Amman, Tabuk–Amman and Haql–Aqaba correctly return no rate (quote by hand).
- Edge case to know: a free-text route naming both NEOM and Tabuk with Aqaba matches NEOM first (the same price today).
- **Exposure checks:** no rate-card string in browser bundles (`.next/static`) or prerendered public pages; `/api/enquiry`, `/api/admin/inquiries`, `/llms.txt` and the sitemap contain no vendor/margin data; the quotation PDF and email read only the quotation, inquiry and customer rows. Vendor cost and margin live only in the admin activity log. The rate card logs nothing to the console.
- **Not yet seen in a browser:** the CRM rate-card panel. Rendering it needs a logged-in admin and the database. Typecheck and unit tests cover it; check it in the live test below.
- Public pages show no fixed price (`src/content/prices.ts` untouched).

## 4. CRM integration and safe test plan

Code path (read and confirmed): form → `POST /api/enquiry` → `createInquiry()` saves `serviceKey` (`crossborder`), pickup, drop-off, date, time, `tripType`, return date and time, adults, large/small bags, child seats, `vehiclePref`, notes, `locale`, `sourcePage` (the route URL) and attribution. If the database fails, the lead goes to the alert email/webhook. If that fails too, the customer sees the WhatsApp fallback with all details (tested locally).

**Important:** `?rs_test=1` only stops analytics events. **It does not mark the CRM row as a test.** A test lead becomes a real row and sends the alert email.

**Test plan (after deploy, only with your OK):**
1. Open `https://www.ridesaudi.com/en/services/intercity-transfers/tabuk-to-aqaba/?rs_test=1`.
2. Submit: name `TEST Claude - please ignore`, round trip, 2 passengers, 3 large bags, GMC Yukon, return date set, notes "TEST".
3. Expect: success with an `RS-…` reference; the WhatsApp button text lists the route, dates, return, bags and vehicle.
4. In `/admin/inquiries/`, open it and check service `crossborder`, locale `en`, source page, passengers, bags, vehicle and return date. Check the **Rate card** panel shows Tabuk ⇄ Aqaba with round trip **1,800 / vendor 1,400 / margin 400**, and the quote amount is prefilled with 1,800.
5. Create a draft quotation (do **not** email it). Check the activity log shows "rate card tabuk-aqaba: vendor 1400, margin 400". Open the PDF and confirm it shows **no** vendor cost or margin.
6. Repeat step 2 on `/ar/services/intercity-transfers/umluj-to-aqaba/?rs_test=1` (one way, Arabic). Expect 1,400 / 1,200 / 200 and locale `ar`.
7. Set both test inquiries to **Lost** and add a note "test". Do not send the quotations.

## 5. Operational risks (confirmed vs assumed)

| Topic | Confirmed | Assumption / unknown | Who resolves |
|---|---|---|---|
| Vehicle crossing into Jordan | — | Unknown whether a Saudi vehicle can cross | Vendor → owner |
| Driver eligibility on both sides | — | Unknown | Vendor → owner |
| Passenger vehicle change at border | One customer asked to be dropped at the Al-Durra Saudi exit gate (CRM) | Whether trips are run as a handover | Vendor → owner |
| Border fees / Jordan insurance | — | Not known if included | Vendor |
| VAT | — | Not known if vendor or selling prices include VAT | Owner (+ accountant) |
| Waiting time | — | Not defined | Vendor |
| Round-trip meaning and return-date changes | Owner rule: one way = ½ selling RT | Same-day wait vs later return; date-change fee | Vendor → owner |
| NEOM pickup coverage | — | Which sites (Sharma, Gayal, Magna, Oxagon, NEOM Bay Airport) the 1,400 covers | Vendor |
| Vehicle type in supplier prices | Past completed Aqaba → Tabuk was an SUV at 1,000 SAR one way | Whether 1,400 RT is sedan or SUV | Vendor |
| Route operating now | Tabuk ⇄ Aqaba completed once (1 Nov 2026); Aqaba → Sharma confirmed (Nov 2026) | Duba and Umluj never operated for us | Vendor |
| Border hours / visa on arrival | Visit Jordan 2026: three crossings listed 24/7, visa on arrival for eligible nationalities, "subject to change" | Current status on the day | Traveller (pages say so) |

## 6. Commercial priority (sister-site CRM, 2026-09-08 → 2026-11-21)

| Rank | Route | Leads | Quoted | Confirmed / completed | Known prices | Supplier ready | Action |
|---|---|---|---|---|---|---|---|
| 1 | **Tabuk ⇄ Aqaba** | 5 | 2 (1,000 SAR) | 1 completed + paid (SUV 1,000 OW); 1 booking cancelled | 1,000 OW SUV; 1,800–2,200 in enquiries | Rate supplied (pending) | Confirm vehicle class; sell first |
| 2 | **NEOM / Haql ⇄ Aqaba** | 5 (NEOM 2, Haql 3) | 2 (850, 1,000) | 1 confirmed (Aqaba Airport → Sharma, sedan 850) | 850 sedan; Tahoe 2,200 RT | NEOM yes (pending); **Haql no** | Get a Haql rate |
| 3 | **Riyadh ⇄ Amman / Jordan** | 5 (+ Hail, Turaif) | 0 | 0 | — | **No** | Negotiate; high value per trip (VIP SUV, bus) |
| 4 | **Tabuk ⇄ Amman** | 3 | 0 | 0 | — | **No** | Negotiate |
| 5 | AlUla → Petra / Jeddah → Jordan | 2 | 0 | 0 | — | No | Hold |
| 6 | Duba ⇄ Aqaba | 0 | 0 | 0 | — | Rate supplied | Keep page; no promotion spend |
| 7 | Umluj ⇄ Aqaba | 0 | 0 | 0 | — | Rate supplied | Keep page; no promotion spend |

**Negotiate next (in order):** (1) SUV/GMC rates for Tabuk ⇄ Aqaba and NEOM ⇄ Aqaba, if 1,400 turns out to be a sedan rate; (2) **Haql ⇄ Aqaba** (3 leads, shortest drive); (3) **Riyadh ⇄ Amman** (most demand, highest ticket); (4) **Tabuk ⇄ Amman**.

Biggest lever (not SEO): most Jordan leads in the export were never quoted (inbox status new/unreviewed). Replying fast to the ones already coming in matters more than any new page.

## 7. Search Console submission list (after deploy)

Submit `https://www.ridesaudi.com/sitemap.xml`, then URL Inspection → Request indexing for:

```
https://www.ridesaudi.com/en/services/cross-border-transfers/jordan/
https://www.ridesaudi.com/ar/services/cross-border-transfers/jordan/
https://www.ridesaudi.com/en/services/intercity-transfers/tabuk-to-aqaba/
https://www.ridesaudi.com/ar/services/intercity-transfers/tabuk-to-aqaba/
https://www.ridesaudi.com/en/services/intercity-transfers/neom-to-aqaba/
https://www.ridesaudi.com/ar/services/intercity-transfers/neom-to-aqaba/
https://www.ridesaudi.com/en/services/intercity-transfers/tabuk-to-amman/
https://www.ridesaudi.com/ar/services/intercity-transfers/tabuk-to-amman/
https://www.ridesaudi.com/en/services/intercity-transfers/riyadh-to-amman/
https://www.ridesaudi.com/ar/services/intercity-transfers/riyadh-to-amman/
https://www.ridesaudi.com/en/services/intercity-transfers/duba-to-aqaba/
https://www.ridesaudi.com/ar/services/intercity-transfers/duba-to-aqaba/
https://www.ridesaudi.com/en/services/intercity-transfers/umluj-to-aqaba/
https://www.ridesaudi.com/ar/services/intercity-transfers/umluj-to-aqaba/
```
If the daily inspection quota runs out (it has before), do the EN Tabuk–Aqaba, NEOM–Aqaba and Jordan pages first. Then run `node scripts/indexnow.mjs` for Bing.

The pages are technically indexable. **Google indexing and rankings are not confirmed** and can only be reported from Search Console after deploy.

## 8. Blockers

| # | Blocker | Owner |
|---|---|---|
| 1 | Border model: same car/driver into Jordan, or handover? | Vendor → you |
| 2 | Vehicle class (and per-car vs per-person) behind 1,400 / 2,000 / 2,400 | Vendor |
| 3 | Round-trip meaning, waiting time, return-date change rule | Vendor → you |
| 4 | VAT and border fees inside or outside the price | You (+ vendor) |
| 5 | NEOM sites covered | Vendor |
| 6 | Who quotes Riyadh–Amman and Tabuk–Amman leads until a vendor rate exists | You |
| 7 | Deploy approval (merge to `vercel-repo/main`) + OK for the 2 test leads in §4 | You |

Not blockers (decided by design): no public prices; GA4 `booking_confirmed` stays in the CRM until you choose Measurement Protocol.

Once items 1–3 are answered, Claude updates the rate card status to `confirmed`, adjusts the page wording to state the border arrangement (a strong selling point once true), and asks for deploy approval.
