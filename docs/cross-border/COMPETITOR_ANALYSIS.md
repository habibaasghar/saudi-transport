# Cross-border competitor analysis (SERP checks 2026-11-30)

Method: web searches for "Riyadh to Dubai private car transfer", "Riyadh to Doha private taxi", "Dammam to Kuwait taxi", "Al Ahsa/Hofuf to Doha taxi", "Riyadh to Bahrain taxi causeway". Only what the result pages showed is recorded; no traffic or ranking estimates are claimed. No competitor text was copied.

| Competitor | What ranks | Strengths | Weaknesses we exploit |
|---|---|---|---|
| daytrip.com | Programmatic pair pages for almost every pair (riyadh→doha 584 km, DXB→riyadh, al-khobar→kuwait-city 442 km, RUH→kuwait) with per-person prices and free cancellation 24 h | Price shown, instant booking, huge domain authority | Templated, no Arabic, no border/document explanation, "per person" framing feels shared |
| blacklane.com | City-to-city pages riyadh-to-dubai, riyadh-to-doha (12 h notice to Qatar, 48 h from Doha) | Brand trust, fixed SAR prices | Premium price, few Saudi origins (no Al Ahsa / Jubail), no Arabic route content |
| shouf.io | Product pages "private transfer between Riyadh and Doha/Dubai" | States vehicle change at the border and document needs | Thin pages, English only |
| airssist.com | dubai-riyadh-chauffeur-service | Claims GCC cross-border licensing and 24 h | Claims are unverifiable; generic copy |
| transfeero.com | doha-to-riyadh-city-center | Door-to-door framing | Single direction, no Saudi-side detail |
| taxiserviceksa.com | /routes/khobar-bahrain/ ("from SAR 350") | Local price anchor | Taxi positioning (cheap-client intent the owner avoids) |
| rome2rio / 12go | Hofuf–Doha, Riyadh–Doha comparisons | Rank for informational "how to get" | Not bookable private cars |

Not found in SERPs checked: Saudi Cab Co., UmrahTransit, Saudi Private Transfers for these cross-border terms (they may rank on other queries; not verified).

## Gaps RideSaudi now fills
1. **Arabic cross-border pages with native phrasing** ("توصيل من الاحساء الى قطر", "توصيل من مطار الدمام الى الكويت"): no competitor found with Arabic pages for these pairs.
2. **Al Ahsa → Doha and Dammam/airport → Kuwait**: no private-car landing page found; both built.
3. **Verified distance/time tables with source and date** (AIO/LLM-friendly) where competitors show one unexplained number.
4. **Explicit "who crosses" answer**: our quote states whether the same permitted car goes through or the vehicle changes at the border, and the Bahrain page explains the Sept 2026 licensed-taxi rule.
5. **Vehicle-led framing** (GMC Yukon/Suburban/Staria) for families and executives instead of per-seat prices.

## Gap we cannot fill yet
- **Prices.** Daytrip, Blacklane and taxiserviceksa show prices; we show none (`src/content/prices.ts` all null). This is the largest conversion gap (also noted on 27 Nov). Needs owner "from" prices per vehicle for at least the P1 routes.
- **Reviews/trust**: competitors show reviews; we have none and will not invent any.
