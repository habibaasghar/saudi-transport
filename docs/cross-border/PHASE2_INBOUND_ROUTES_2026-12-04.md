# Cross-border phase 2: inbound routes, Jordan, form (2026-12-04)

Live as 7deb617 on main (Jordan cluster itself went live as df9f6a5 from the Jordan session).

## Demand evidence (Google Autocomplete, gl=sa, 4 Dec 2026)
| Inbound intent | Example suggestions |
|---|---|
| Bahrain airport → Eastern Province | bahrain airport to khobar taxi, bahrain airport to dammam taxi/fare, bahrain airport to dhahran, توصيل من مطار البحرين الى الدمام / الخبر / الرياض |
| Bahrain → Riyadh | bahrain to riyadh by car/by road, bahrain to riyadh taxi price, توصيل من البحرين الى الرياض |
| Kuwait → Dammam | kuwait to dammam taxi price, kuwait to dammam airport taxi, توصيل من الكويت الى الدمام / مطار الدمام |
| Kuwait → Riyadh | توصيل من الكويت الى الرياض / مطار الرياض, kuwait to riyadh by road |
| Doha → Riyadh | private taxi from doha to riyadh, doha to riyadh taxi service, توصيل من الدوحة الى الرياض |
| Dubai → Riyadh | dubai to riyadh car with driver, private taxi from dubai to riyadh, توصيل من دبي الى الرياض |
| Jordan ⇄ Saudi | توصيل من الاردن الى السعودية, توصيل من الرياض الى الاردن, توصيل من تبوك الى الاردن (Jordan pages cover both directions) |
Weak / flight-dominated (no page): sharjah to riyadh, muscat to riyadh, abu dhabi to riyadh (covered on dubai-to-riyadh), doha to dammam / al ahsa (rows on doha-to-riyadh).

Competition: for inbound pairs only Daytrip-style programmatic listings and 12go/rome2rio comparisons were found in earlier SERP checks; no Arabic private-car page for "توصيل من مطار البحرين الى الخبر" or "توصيل من الكويت الى الدمام" was found. These are the lowest-competition targets, so they are first in the indexing queue.

## Pages added (EN + AR)
| URL | Angle | Key figures (Google Maps, 4 Dec 2026) |
|---|---|---|
| /services/intercity-transfers/bahrain-to-dammam/ | BAH airport arrivals to Khobar, Dammam, Dhahran, DMM | 55 / 79 / 88 / 105 km |
| /services/intercity-transfers/bahrain-to-riyadh/ | Families returning from Bahrain, Dammam stop | 474 km, ~4 h 55 |
| /services/intercity-transfers/doha-to-riyadh/ | Hamad airport pickups, Al Ahsa halfway stop | 597 km, ~6 h 35 |
| /services/intercity-transfers/kuwait-to-dammam/ | KWI to Jubail, DMM, Dammam, Khobar | 335 / 390 / 413 / 434 km |
| /services/intercity-transfers/kuwait-to-riyadh/ | Long day, RUH airport drop | 603 / 631 km |
| /services/intercity-transfers/dubai-to-riyadh/ | DXB or Abu Dhabi pickup, overnight option | 1,006 / 894 km |

Each is linked from its outbound page's return section, its country hub's route list and the cross-border hub. Outbound pages now read one-way (eyebrow arrow, description) so the pair does not compete. Similarity to closest page ≤ 0.07 (site max for cross-border 0.13).

## Form
Email is now optional on the full enquiry form; the WhatsApp number stays required. Leads still go to the CRM database and the alert email; the customer can also send the same details on WhatsApp from the success screen. CRM already sends the quotation PDF on WhatsApp when no email was given.

## Verification
tsc, lint (0 errors), build OK; 152/152 tests on an isolated Postgres with all migrations; local audit 456 URLs all 0; live: 20 checked URLs 200 + self-canonical; 6 new routes in sitemap; IndexNow 48 URLs HTTP 200.

## Indexing queue (Search Console, 1–2 per day when requests are accepted)
1. /ar/services/intercity-transfers/bahrain-to-dammam/
2. /en/services/intercity-transfers/bahrain-to-dammam/
3. /ar/services/intercity-transfers/kuwait-to-dammam/
4. /en/services/cross-border-transfers/
5. /ar/services/intercity-transfers/bahrain-to-riyadh/
6. /en/services/intercity-transfers/doha-to-riyadh/
7. /ar/services/cross-border-transfers/jordan/
8. /en/services/intercity-transfers/al-ahsa-to-doha/

## Images wanted from the owner (real photos only, no stock or competitor images)
1. A partner GMC Yukon / Suburban with luggage loaded (hero for long cross-border routes).
2. The vehicle at or near the King Fahd Causeway, or at Bahrain airport arrivals pickup.
3. Hyundai Staria interior with family luggage (used on Kuwait/Bahrain pages).
4. Any real trip photo at Salwa, Al Khafji or the Jordan border area (no faces of customers without consent).
Current heroes reuse existing licensed city images (Doha, Kuwait Towers, Manama, Dubai, causeway).
