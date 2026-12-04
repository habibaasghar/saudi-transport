# Jordan Stage 3: inside-Jordan cluster + Haql–Aqaba (2026-12-04)

Owner, 2026-12-04: "within Jordan we have drivers", plus a request to cover every route Saudi visitors search for and to deploy. Stage 1+2 (cross-border pages) went live on 2026-12-04 at `df9f6a5`.

## New pages (EN + AR = 24 URLs)

| Page | Primary search (EN / AR) | Facts used (source) |
|---|---|---|
| /services/tourism-transport/jordan/ (hub) | private car with driver Jordan / سيارة مع سائق في الأردن | route table (Rome2Rio, Daytrip, Rough Guides, Visit Jordan) |
| /services/airport-transfers/queen-alia-airport/ | queen alia airport to petra/dead sea/amman / من مطار الملكة علياء | 34 km Amman, 53 km Dead Sea, 204 km Petra (Rome2Rio) |
| /services/airport-transfers/aqaba-airport/ | aqaba airport to petra/wadi rum / مطار العقبة | 10 km to Aqaba (Rome2Rio) |
| /services/intercity-transfers/amman-to-petra/ | amman to petra private transfer / من عمان الى البتراء | 229 km, 2 h 50 (Rome2Rio); Route 65 251 km (Visit Jordan) |
| /services/intercity-transfers/amman-to-dead-sea/ | amman to dead sea / من عمان الى البحر الميت | 51 km, 48 min (Rome2Rio) |
| /services/intercity-transfers/amman-to-wadi-rum/ | amman to wadi rum / من عمان الى وادي رم | 321 km, 4 h 10 (Daytrip) |
| /services/intercity-transfers/amman-to-aqaba/ | amman to aqaba by car / من عمان الى العقبة | 331 km, 3 h 40 (Rome2Rio) |
| /services/intercity-transfers/aqaba-to-petra/ | aqaba to petra / من العقبة الى البتراء | 126 km, 1 h 35 (Rome2Rio) |
| /services/intercity-transfers/aqaba-to-wadi-rum/ | aqaba to wadi rum / من العقبة الى وادي رم | 70 km, 1 h (Rough Guides); cars stop at Visitor Centre / Rum village (Rough Guides, Wikivoyage) |
| /services/intercity-transfers/petra-to-wadi-rum/ | petra to wadi rum / من البتراء الى وادي رم | 113 km, 1 h 50 (Daytrip) |
| /services/intercity-transfers/dead-sea-to-petra/ | dead sea to petra / من البحر الميت الى البتراء | 188 km, ~3 h (Visit Jordan) |
| /services/intercity-transfers/haql-to-aqaba/ (cross-border) | haql to aqaba / من حقل الى العقبة، توصيل من حقل الى العقبة | 36 km, 30 min (Rome2Rio) |

Every page covers both directions. NEOM–Aqaba no longer targets Haql in its title or H1, and its Haql FAQ was replaced, so the two pages do not compete. The cross-border page's "Do you run trips inside Jordan? Not at the moment" FAQ now says yes and links the hub.

## Arabic keyword note

"سائق في الأردن" and "سائق خاص في عمان" are mostly job-seeker searches (وظائف، مطلوب، راتب). The pages use "سيارة خاصة مع سائق" and "توصيل من … إلى …" instead.

## Checks (local production build)

468 sitemap URLs, indexability audit 0 issues. All 38 Jordan URLs: 200, index/follow, self-canonical, reciprocal hreflang, in sitemap and llms.txt, 3–13 contextual inlinks, no price text. Similarity ≤ 0.296 (target < 0.30). Arabic mobile layout checked. Only the 10 database tests that need `DATABASE_URL` fail, as before.

## Still needs the owner

- **Photos** (none used; no stock images): Petra Treasury, Wadi Rum, Dead Sea, Aqaba seafront, Queen Alia arrivals, and your actual Jordan vehicles. Send owned photos and they are cropped, renamed and given EN/AR alt text.
- **Vehicles in Jordan**: which models and seat counts your Jordan drivers use. Pages say "sedan, SUV or larger van, confirmed in the quotation" until you tell us. The site-wide WhatsApp route template lists GMC / Staria / sedan as options.
- **Prices inside Jordan**: none published; quoted per trip.
- **Day hire / multi-day**: pages say it "can be requested". Confirm that your Jordan drivers do full days.
