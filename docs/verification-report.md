# Verification report: facts the owner must confirm before they are published

## Vehicle pages, 2026-11-27 (Phase 3A)
Built: `/fleet/gmc-yukon-with-driver/` and `/fleet/hyundai-staria-with-driver/` (EN + AR). The GMC and Staria guides were merged into them (308, 0 GSC impressions).
Needs owner confirmation before it can be published:
- GMC Yukon / Suburban / Tahoe: passenger and large-bag capacity (pages say "confirmed per vehicle in the quotation")
- Hyundai Staria: whether a 9- or 11-seat version is supplied (page publishes 7 only)
- Toyota Hiace and Toyota Coaster: do partners supply them? No page until confirmed
- "From SAR" price per vehicle for the 8 routes in each vehicle table (`src/content/prices.ts`, keys `gmc`, `staria`)

## Airport pages, 2026-11-27 (Phase 3B)
Built: `/services/airport-transfers/tabuk-airport/` and `/services/airport-transfers/yanbu-airport/` (EN + AR). Distances read from Google Maps on 27 Nov 2026 (airport as start point).
NEOM Bay Airport (NUM): no page. Only 3 local facts verifiable, schedule small and changing, project area restricted; covered as a section on the Tabuk airport page.
Owner to confirm:
- Partners can collect at TUU and YNB (pages say availability is confirmed in the quotation)
- Whether NEOM / Sharma pickups are possible at all (page promises nothing)
- "From SAR" prices for both airports (`src/content/prices.ts`)

## Route pages, 2026-11-27 (Phase 3C, P1)
Built: madinah-to-yanbu, madinah-to-tabuk, tabuk-to-alula (EN + AR, both directions on one page). Distances from Google Maps, 27 Nov 2026.
Not built: tabuk-to-neom (restricted project area, too few verifiable facts). P2/P3 (tabuk-to-jeddah, tabuk-to-dammam, yanbu-to-umluj) later.
Note: the brief's "Madinah Airport to Yanbu about 246 km" measures about 266 km from MED to Yanbu's historic area; 246 km is from the Prophet's Mosque. Brief's "Madinah to Tabuk about 683 km" matches the Route 15 road (about 690 km); the faster road through AlUla is about 633 km.
Owner to confirm: partner coverage for Tabuk and the north-west; "from" prices for the three routes.

## Cross-border pass (2026-11-30)
- [OWNER] Which partners hold permits for each crossing (Causeway, Salwa, Al Batha, Al Khafji); same car through, or vehicle change at the border?
- [OWNER] "From" prices per vehicle for cross-border routes (prices.ts entries exist, all null).
- [OWNER] Specs/photos for GMC Yukon XL, Suburban, Tahoe, Land Cruiser, Mercedes S-Class (named in the brief as partner vehicles; no capacities published).
- [VERIFIED 2026-11-30] Causeway licensed-taxi permission (from 6 Sep 2026): official Bahrain MTT announcement of 5 Sep 2026, in coordination with Saudi TGA (https://www.mtt.gov.bh/news/transportation-ministry-announces-licensed-taxis-permitted-transport-passengers-king-fahd). It is a permission for licensed taxis (vehicles max 5 years old), not a ban on other licensed carriers; copy worded accordingly.
- [OWNER] Oman (Riyadh to Muscat via the Empty Quarter road): partner coverage? Demand seen in autocomplete.

## Saudi–Jordan cross-border pages (added 2026-11-30, `src/content/jordan.ts`)
Pages say each item below is "confirmed in your quotation". Owner must confirm before any wording is strengthened:
- Can a Saudi-plated partner vehicle and driver carry paying passengers into Jordan (and back)? Or is the trip done with a handover at the border? Per crossing: Al-Haditha/Al-Omari, Halat Ammar/Al-Mudawwara, Al-Durra.
- Can pickups be made inside Jordan (Amman, Queen Alia Airport, Aqaba, King Hussein Airport) for trips into Saudi Arabia, and by whom?
- Is a stop at Petra / Wadi Musa or onward to Wadi Rum offered as part of a cross-border trip?
- Overnight trips (Riyadh–Amman): who arranges the driver's accommodation; one or two drivers.
- Site-access arrangements for NEOM project pickups.
- Re-check border hours and visa-on-arrival notes with Jordan Customs and the US Embassy Amman alert (both failed to load on 2026-11-30).

## Jordan stage 2 (2026-11-30): vendor routes and pricing
Full checklist: `docs/jordan-supplier-verification.md`. Rate card (internal, server-only): `src/server/pricing/rate-card.ts`; all four vendor routes are `pending_supplier_confirmation`.
