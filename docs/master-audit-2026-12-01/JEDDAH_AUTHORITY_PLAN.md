# Jeddah authority plan — pass 1 (2026-12-02)

## Scope

**Competitors checked on 2026-12-02 (structure only; no text copied):**
- umrahtaxionline.com (39 URLs)
- easytaxiksa.com (5 URLs)
- taxisaudiarabia.com, the owner's sister site (513 URLs)

**Distances:** Google Maps, driving, usual traffic, read on 2026-12-02.

## What the competitors do that wins leads

| Competitor | What they do | Our position |
|---|---|---|
| umrahtaxionline | **A fixed SAR price in the title and H1**, e.g. "Jeddah Airport to Madinah Taxi \| 450 SAR Fixed Price", plus a fare table per vehicle (450 / 550 / 750 / 950 SAR) | We publish **no prices**. This is the single biggest gap, and only the owner can close it |
| easytaxiksa | One page with vehicle cards (Camry 4 seats, Staria 7, GMC 7, HiAce 11), a booking page and Trustpilot. Its leads come from ads and reviews, not SEO pages | We have vehicle cards in the form. We have no reviews profile |
| taxisaudiarabia | A Jeddah hub, 12 district pages, about 20 Jeddah routes, hotel-named airport routes (Fairmont, Swissotel, Conrad, Hilton, Pullman Zamzam, Clock Tower), and distance pages | It is the sister brand, so we stay different: no district or hotel doorway pages, and no copied text |

## Jeddah cluster: existing pages (all 200, indexable, in the sitemap)

- Jeddah city page.
- JED airport page.
- JED airport → Makkah (Umrah).
- Jeddah ↔ Makkah, Madinah, Taif, Yanbu, Riyadh, AlUla, Dammam, Jazan, Abha, Al Baha: both directions for each.
- KAEC location page.
- Jeddah event transport.
- 4 Jeddah guides.

## Done in this pass

| Change | Why |
|---|---|
| **New:** `/services/umrah-transport/jeddah-airport-to-madinah/` (EN+AR) | Every Umrah competitor has this page. Landing at JED and going to Madinah first is a distinct intent. The page covers ihram later at Dhul Hulaifah, the terminals, the airport train, night arrivals and a rest stop. Verified: T1 → Prophet's Mosque about 395 km / 3 h 49 min; North Terminal about 388 km / 3 h 46 min |
| **Upgraded:** JED airport → Makkah | The page had no distance at all. Added a terminal table (T1 94 km / 1 h 09; Hajj Terminal 110 km / 1 h 25; North 113 km / 1 h 32), sections on ihram before landing, which terminal, and car vs the airport train, plus 2 FAQs. The title now carries the distance |
| **Upgraded:** KAEC page | Replaced "about 100 km, public sources" with verified figures: JED 108 km / 1 h 11; Al Balad 129 km; King Abdullah Port → JED 112 km; KAEC → Haram 177 km; KAEC → Madinah 333 km. Retitled for "Jeddah to KAEC" |
| **Links** | The new page is linked from the JED airport page, Jeddah → Madinah, the Madinah city page, JED → Makkah, the Umrah menu and auto-links |

## Not built, on purpose

| Idea | Reason |
|---|---|
| A separate Jeddah → KAEC route page | The KAEC location page already targets this intent, so two pages would compete |
| Jeddah district pages (Al Balad, Corniche, Obhur …) | Doorway risk, and they copy the sister site's structure. The city page already has a district distance table |
| One page per Makkah hotel | Doorway risk. The JED → Makkah page covers drop-off near the Haram |
| Jeddah → NEOM / Abu Dhabi | No confirmed partner coverage |

## Next Jeddah steps, in order

1. **Prices (owner).** Give per-vehicle fares for JED → Makkah, JED → Madinah, Makkah → Madinah, Jeddah → Taif and Makkah → JED airport (sedan / GMC / Staria). `src/content/prices.ts` is ready; prices then show in the page, the title and the FAQ.
2. **Miqat transfers page** (Masjid Aisha / Taneem, Ji'ranah, Yalamlam, Juhfah). Umrahtaxionline has 3 pages for these. Build one page under umrah-transport, after step 1.
3. **Jeddah city tour / Al Balad half-day** with a private driver: an existing tourism pattern, a premium intent.
4. **Makkah → Jeddah airport:** add flight-time planning facts (check-in margins per terminal) to the existing page.
5. **Then Makkah, then Madinah, Riyadh, AlUla and Yanbu**, in the same way: compare competitors, enrich existing pages first, and create a page only for a distinct intent.

## Data needed from the owner

1. **Prices** per route and per vehicle. This is the biggest lead driver; competitors put prices in the title.
2. **Google Ads budget.** SEO alone cannot reach 50 enquiries a day on a domain with 13 indexed pages. Ads can start leads in days.
3. **Google Business Profile.** Needs a real address or a service-area setup, and the CR number.
4. **Real reviews:** a Trustpilot or Google review link once there are real customers. Fake reviews are never added.
5. **Partner coverage confirmation** for KAEC, Yanbu, AlUla and the Red Sea.
