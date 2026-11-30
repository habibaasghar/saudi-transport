# Jordan SEO: Stage 2 report (2026-11-30)

Branch `claude/jordan-seo-cluster`. **Not pushed, not deployed, production untouched.**

## 0. Base changed: Stage 1 was rebased

Between Stage 1 and Stage 2, the separate cross-border pass (567f849 + 88ac9ae) went to `vercel-repo/main`. It rewrote the cross-border hub and added a `crossborder` form service, a cross-border WhatsApp template and a `page_group` GA4 parameter. Stage 1 was rebased onto it (now `ec6b183`):
- Jordan pages use the `crossborder` service (form hint, CRM service key, WhatsApp template).
- Jordan is added to the new hub's route list and border list, and its meta description ("…Bahrain, Kuwait and Jordan").
- The hub's verified Google Maps distance table was left as it is (Jordan distances come from other sources, so they are not mixed in).

## 1. Stage 1 review against the reports

Verified on a fresh production build: all Stage 1 pages, Arabic versions, registry entries, form prefill, WhatsApp texts and `areaServed` (Saudi Arabia + Jordan) work. No duplicate route was created in Stage 2.

## 2. New routes (vendor-priced)

| Route | Page | Status |
|---|---|---|
| NEOM ⇄ Aqaba | existing `/services/intercity-transfers/neom-to-aqaba/` | now on the rate card |
| Tabuk ⇄ Aqaba | existing `/services/intercity-transfers/tabuk-to-aqaba/` | now on the rate card |
| Duba ⇄ Aqaba | **new** `/{en,ar}/services/intercity-transfers/duba-to-aqaba/` | coast road ~308 km (Rome2Rio), Duba port ferry arrivals, round trip vs one way |
| Umluj ⇄ Aqaba | **new** `/{en,ar}/services/intercity-transfers/umluj-to-aqaba/` | ~618 km full day (Rome2Rio), Red Sea resort pickups, Yanbu airport, overnight split |

Each new page has both directions, EN + AR, route-specific H1/title/description/FAQs, the crossing, vehicle guidance, a checklist, the prefilled form and the cross-border WhatsApp text. Each gets ≥ 3 contextual inlinks (Jordan page, NEOM–Aqaba, Tabuk–Aqaba, Tabuk airport, Yanbu airport).

**Honest note:** search demand for Duba → Aqaba and Umluj → Aqaba is close to zero (two Arabic "distance" suggestions, no English suggestions, no past leads). They were built because the vendor can supply them and the owner asked. Expect their value to come from WhatsApp/AI-assistant answers and links you share, not from Google volume.

## 3. Pricing

A server-only rate card holds vendor cost and selling price separately, matches both directions and both languages, and feeds the CRM: a panel on the inquiry page, a prefilled quote amount, and margin logged internally. No public page shows a price. Details: `jordan-pricing-implementation.md`.

## 4. CRM re-analysis (sister-site export 2026-09-08 → 2026-11-21, aggregate)

- Jordan-related leads: **19 of 515**; vehicles: VIP SUV 8, sedan 7, van 2, bus 2; trip type: one way 9, round trip 1, unset 9.
- Lead source: **6 of 19 from chatgpt.com**, 13 from the website quote form.
- Quotations: Aqaba → Tabuk **completed and paid** (SUV, 1,000 SAR, 1 Nov 2026); Aqaba Airport → Sharma **confirmed** (sedan, 850 SAR); Aqaba → Tabuk and Haql → Aqaba quoted at 1,000 SAR; 1 Tabuk → Aqaba booking cancelled. Most leads were never quoted (inbox status new/unreviewed), so **follow-up speed is a bigger lever than more pages.**
- Requested destinations outside the vendor list: Haql → Aqaba (3), Riyadh → Amman/Jordan (4), Tabuk ⇄ Amman (3), AlUla → Petra, Jeddah → Jordan.
- No Duba, Umluj or Al Wajh → Aqaba requests.

Full route table: `jordan-new-route-research.csv`.

## 5. Route decisions

Published: the 4 vendor routes (2 new pages). Kept merged: Haql ⇄ Aqaba (inside NEOM–Aqaba). Held: Tabuk ⇄ NEOM and Duba ⇄ NEOM (Saudi-domestic, restricted sites), AlUla ⇄ Amman. Rejected: Al Wajh ⇄ Aqaba (covered on the Umluj page), Riyadh ⇄ Aqaba.

## 6. Conversion

Form and WhatsApp audit, fixes and measurement plan: `jordan-conversion-audit.md`. WhatsApp texts now carry the route, dates, passengers, bags, trip type with return and the vehicle, so customers never retype them.

## 7. SEO and indexability (technical, local production build; not Google indexing)

- 438 sitemap URLs (was 430): status, robots, canonical, hreflang, Link header, < 3 inlinks — all 0.
- Jordan pages' closest-page similarity: 0.23–0.30 (target < 0.30; the Tabuk–Aqaba/NEOM–Aqaba/Duba–Aqaba trio sits at 0.29–0.30, the ceiling, because they share the Al-Durra facts).
- No price strings on public pages or in browser bundles.
- Arabic mobile (375 px) checked on the Umluj page, including the full form flow.
- **Indexing by Google is not confirmed.** That can only be seen in Search Console after deploy.

## 8. Domain strategy (RideSaudi vs TaxiSaudiArabia)

Evidence for the split exists only on TSA (it has the leads; RideSaudi has no Jordan impressions yet), so it cannot be validated against RideSaudi rankings. Recommendation stands: TSA keeps "taxi" and per-direction pages; RideSaudi targets private car/family/GMC/planning queries and AI-assistant answers, with one page per corridor. TSA was not changed. Re-check in GSC 8–12 weeks after deploy.

## 9. Checks run

`tsc` pass · ESLint 0 errors (2 pre-existing warnings in untouched files) · `next build` pass (461 pages) · Vitest 90 pass / 13 skipped / 10 fail. The 10 failures are DB tests (`inquiry`, `crm`, `enquiry-api`) that need `DATABASE_URL`, which this machine lacks; they failed the same way before Stage 2. · indexability audit 0 issues · old phone number absent.

## 10. Unresolved business decisions (needed before deploy)

1. **Border model:** does the same car and driver cross into Jordan, or is there a handover at Al-Durra/Al-Mudawwara? (`jordan-supplier-verification.md` B1–B3)
2. **Vendor vehicle class** behind 1,400 / 2,000 / 2,400 SAR, and whether the price is per vehicle. Past SUV one-way quotes were 1,000 SAR, above the new 900.
3. **Round trip meaning:** same-day wait or later return; waiting limits; date-change rule.
4. **VAT and border fees:** included or not, in vendor and selling prices.
5. **Which NEOM sites** the NEOM rate covers.
6. **Publish prices or not:** pages stay quotation-based until you approve; if you approve, "from" prices can go on the 4 vendor routes.
7. **Next vendor prices to request:** Haql ⇄ Aqaba, Tabuk ⇄ Amman, Riyadh ⇄ Amman.
8. **`booking_confirmed` in GA4:** keep it in the CRM only, or set up the GA4 Measurement Protocol (needs an API secret)?
9. **Deploy:** merge this branch onto `vercel-repo/main` and push (your explicit OK). After that, send one live test lead with `?rs_test=1` and submit the 6 new/changed Jordan URL pairs in Search Console.
