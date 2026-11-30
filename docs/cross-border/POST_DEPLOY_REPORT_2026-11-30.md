# Post-deploy report: GSC, indexing, CRM, conversion (2026-11-30)

Production: 88ac9ae (cross-border) then 3e81ee9 (conversion fixes below). Live-verified.

## 1. Live Search Console (read 30 Nov 2026, domain property ridesaudi.com)
- Performance, 28 days: 20 clicks, 841 impressions, CTR 2.4%, avg position 12.8. 76 queries, **0 cross-border queries** (EN or AR). Impressions come from the Madinah–AlUla guide (AR 455, EN 211), Riyadh–Jeddah guide, homepage (`https://ridesaudi.com/` 14 clicks) and 3 "airport transfers saudi arabia" variants at positions 25–68.
- Clicks shown per query are all 0: the 20 clicks are on anonymised/branded queries landing on the homepage.
- Page indexing: **13 indexed**, 381 not indexed = 378 "Discovered – currently not indexed" + 3 "Page with redirect". **0 "Crawled – currently not indexed"**.
- Crawl stats (~90 days): 346 requests total; HTML 12%, JS 30%, images 20%; purpose: refresh 93%, discovery 7%; responses 72% 200, 24% 301, 3% 302, 2% 5xx (favicon, transient; now 200). Avg response 151 ms.
- Links report: **0 external links**; Google reports 0 internal links (it has fetched too little HTML to record them).
- Sitemap: index submitted 29 Nov but **last read 23 Nov**; 409 discovered. Resubmitted 30 Nov ("Sitemap submitted successfully").

### URL inspection
| URL | Status | Last crawl | Discovery | Canonical |
|---|---|---|---|---|
| /en/services/cross-border-transfers/ | Discovered – not indexed | N/A (never) | sitemap.xml; referring page none | N/A |
| /en/services/intercity-transfers/al-ahsa-to-doha/ | URL is unknown to Google | N/A | none yet (sitemap not re-read) | N/A |
Request indexing for the hub returned "We had a problem submitting your indexing request. Please try again later" (same block as 27 Nov). Not retried.

## 2. Indexing diagnosis (evidence-based)
Live crawl of all 424 sitemap URLs as Googlebot (30 Nov): 424 × 200, 0 redirects in internal links, 0 orphans, every page ≤ 2 clicks from `/en/` or `/ar/`, median 1,199 words in `<main>`, 10th percentile 888, none < 300. Local audit: canonical/hreflang/robots/sitemap all 0 issues.

| Bucket | Finding | Verdict |
|---|---|---|
| A. Technical | No blocking issue. Minor: homepage reached via `http://ridesaudi.com/ → https://ridesaudi.com/ → https://www.ridesaudi.com/ → /en/` (3 × 308); Google's homepage URL with clicks is the apex. 27% of crawl hits were redirects. | Not the cause of 378 un-crawled URLs; worth trimming (Vercel domain setting). |
| B. Content quality | Cannot be the reason yet: Google has not crawled the 378 pages ("Crawled – not indexed" = 0), so it has not judged them. Pages are long and distinct (similarity ≤ 0.13 in the cross-border cluster). | Not proven either way. |
| C. Authority / backlinks | GSC: 0 external links. Crawl demand ~4 requests/day, 7% discovery. A brand-new domain with no external references gets a tiny crawl budget, and Google spends it refreshing the homepage, JS and images. | **Main cause** (evidence: crawl stats + links report). |
| D. Discovery / internal links | All pages reachable in ≤ 2 clicks and in the sitemap; the sitemap had not been re-read for 7 days. | Not the cause; sitemap re-read now requested. |

Conclusion: the site has a crawl-demand problem, not a page problem. More pages will not help; external references (listings, partners, directories) and a few strong internal hubs being crawled will.

## 3. Admin / CRM
- Code requires exactly two variables for staff sign-in: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` (src/proxy.ts, src/server/auth/supabase.ts). They are inlined at build, so add them in Vercel for **Production and Preview** and **redeploy**.
- Confirmed missing in production: after 3e81ee9 the live `/admin/login` shows "CRM sign-in is not configured…" (that text only renders when both are absent). Before, it was a 500.
- `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY` in `.env.example` belong to the old lead store and are **not** read by the current code, so they cannot substitute.
- Leads: the enquiry API writes to `DATABASE_URL` (Supabase Postgres) independently of the admin. Last confirmed live: RS-2611-0030 (27 Nov). Not re-verified today because no test submission is authorised yet.
- Vercel CLI login on this machine has expired and the Vercel dashboard is signed out, so the env list itself could not be read.
- After the variables are added: sign in, open `/admin/inquiries`, filter for `crossborder`.

## 4. WhatsApp and mobile tests (live, 375 px and desktop, EN + AR)
| Check | Result |
|---|---|
| Hero WhatsApp on route pages | Route-aware cross-border template (route, date, passengers, bags, vehicle, nationalities, one-way/return) |
| **Mobile sticky bar + floating WhatsApp** | **Was generic** ("I would like to request a private transfer quotation"). **Fixed in 3e81ee9**: reuses the route message; verified live on /ar/…/al-ahsa-to-doha/ |
| Header/footer WhatsApp on route pages | Now also route-aware (same hook) |
| Form | Service pre-selected `crossborder`, pickup/drop-off pre-filled, one-way/return, date/time, passengers, bags, vehicle cards (GMC Yukon, Suburban, Tahoe, Staria, Luxury SUV) |
| Form label on phones | Was truncated ("Cross-border transfer (UAE, Qata…"); shortened to "Cross-border transfer" / "توصيل عبر الحدود" |
| Arabic RTL | Correct (breadcrumbs, hero, buttons, sticky bar mirrored) |
| Horizontal overflow | None at page level; 4-column hub table scrolls inside its own box |
| GA4 | `whatsapp_click` now carries `location=sticky_bar`; every event has `page_group` |

Remaining friction (not changed): the full form requires an email (needed for the quotation PDF). The 3-field quick quote above it is WhatsApp-only, so customers without email still have a path.

## 5. URLs to request indexing (once Google accepts requests again; max ~5/day)
1. /en/services/cross-border-transfers/
2. /ar/services/cross-border-transfers/
3. /en/services/intercity-transfers/dammam-to-bahrain/
4. /en/services/intercity-transfers/al-ahsa-to-doha/
5. /ar/services/intercity-transfers/al-ahsa-to-doha/
6. /en/services/intercity-transfers/riyadh-to-doha/
7. /en/services/intercity-transfers/dammam-to-kuwait-city/
8. /ar/services/intercity-transfers/dammam-to-doha/

## 6. Business confirmations still open
- Partner permits per crossing; same car through or change at the border.
- "From" prices per vehicle for the P1 routes (biggest gap vs Daytrip/Blacklane).
- Seats/photos for GMC Yukon XL, Suburban, Tahoe, Land Cruiser, S-Class.
- Oman (Riyadh–Muscat) coverage.
- A real address for Bing Places / Google Business Profile (needed for listings, which also build external references).

## 7. Next 7 days
| Day | Action | Owner |
|---|---|---|
| 1 | Add the 2 Supabase Auth vars in Vercel, redeploy, sign in to /admin | Owner |
| 1 | Authorise one marked test enquiry (Riyadh → Doha) and confirm CRM row `crossborder` + alert email | Owner → Claude |
| 1–8 | Request indexing for 1–2 URLs/day from the list above when GSC accepts | Claude/owner |
| 2–7 | 5 external references from BACKLINK_KIT (Bing Places, GBP once address is known, GCC/expat directories, partner sites) | Owner |
| 3 | Vercel Domains: redirect `ridesaudi.com` straight to `https://www.ridesaudi.com/en/` to cut one hop (optional) | Owner |
| 7 | Weekly report (template below); check Pages report for any move from "Discovered" to "Crawled"/"Indexed" | Claude |

## Weekly SEO and lead report (template)
| Metric | This week | Last week | Source |
|---|---|---|---|
| Indexed pages | | 13 | GSC → Pages |
| Discovered – not indexed / Crawled – not indexed | | 378 / 0 | GSC → Pages |
| Crawl requests (HTML share) | | 346 per ~90 d (12%) | GSC → Crawl stats |
| External links | | 0 | GSC → Links |
| Impressions / clicks / CTR | | 841 / 20 / 2.4% (28 d) | GSC → Performance |
| Cross-border impressions | | 0 | GSC, query filter dubai/doha/qatar/bahrain/kuwait + AR |
| page_group=cross_border sessions | | – | GA4 |
| whatsapp_click (cross_border) | | – | GA4 |
| generate_lead (cross_border) | | – | GA4 |
| CRM leads service_key=crossborder | | – | /admin/inquiries |
| Qualified (staff-marked) / booked | | – | CRM status |
Impressions ≠ clicks ≠ leads ≠ bookings: only the last two rows measure the business goal (2–3 qualified cross-border enquiries/day).
