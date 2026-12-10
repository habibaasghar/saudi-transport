# RideSaudi SEO growth roadmap

Living document. Update after every verified task. Last updated: 2026-12-10.
Evidence rule: only numbers read from Search Console, GA4, the repo or a live URL are stated as facts. Everything else is marked "hypothesis".

## 1. Baseline (read 2026-12-09/10)

### Website
- Next.js app, English and Arabic, 512 URLs in the sitemap index (pages, routes, guides, fleet, cross-border, Jordan, heavy transport).
- Local indexability audit (`scripts/indexability-audit.mjs`, production build): status, robots, X-Robots-Tag, canonical, hreflang, Link header, few inlinks, sitemap href mismatches all 0 across 512 URLs.
- robots.txt allows all, blocks /api/ and /admin/, lists the sitemap index. llms.txt route exists.
- All 15 priority routes from the master brief existed before this work, EN + AR. Five more were added on 2026-12-10 (section 6).

### Search Console (domain property sc-domain:ridesaudi.com, last 3 months, read 2026-12-09)
- 49 clicks, 3.46K impressions, CTR 1.4%, average position 19, 604 queries, 328 pages with impressions.
- Demand seen is informational "distance / how many hours" queries, mostly Arabic AlUla ones.
- Top pages by impressions: AR Madinah-AlUla guide 816 (position 11.0, 1 click), EN guide 461 (9.2, 3 clicks), AR hail-to-alula 137 (7.7), AR jeddah-to-alula 104 (11.4), EN riyadh-to-jeddah guide 81 (8.4, 0 clicks).
- Homepage impressions are split over four URL variants (http/https, apex/www, /en/). Apex homepage: 14 clicks / 47 impressions.
- Indexing (Pages report, 4 Dec): 431 indexed, 260 not (61 redirects, 174 discovered not crawled, 25 crawled not indexed). Request Indexing failed on 9 Dec with "try again in a few hours".

### GA4 (property 565896007, last 7 days, read 2026-12-09)
- 70 active users, 25 organic sessions, 47 direct, 2 social.
- **Key events: 0.** The code sends generate_lead, whatsapp_click, phone_click, email_click, form_submit, quote_request, vehicle_selection through GTM-NB9KHHW4.
- Search Console is not linked to GA4.
- Not read: events list, landing-page conversion rates (Admin and report pages would not render in the browser pane).

### Lead outcome
- No confirmed organic leads are recorded in GA4. The owner reported 0 leads in the days before 3 Dec. CRM data was not available this session.

## 2. Main problems (ranked)

| Priority | Problem | Evidence | Status |
|---|---|---|---|
| P0 | Conversions are not measured: 0 key events | GA4 home card, 7 days | BLOCKED: needs GA4 Admin (see section 7) |
| P0 | Homepage redirect chain: http apex, https apex, www, /en/ = 3 hops, about 5 s | curl 2026-12-10 | BLOCKED: first two hops are Vercel domain settings |
| P1 | Indexing: 174 URLs discovered but not crawled | GSC Pages, 4 Dec | Pending: needs fresh GSC session |
| P1 | Impressions without clicks on distance queries | GSC queries/pages above | Partly done: meta description hook added |
| P2 | GSC not linked to GA4 | GA4 recommendation card | BLOCKED: owner action |
| P2 | No prices on route pages (largest gap in competitor review) | memory: competitor FAQ pass | BLOCKED: owner must supply prices |
| P3 | 0 backlinks (GSC, 26 Nov) | GSC links | Outreach drafts exist in docs/leads |

## 3. Keyword opportunities (evidence-based)

| Query family | GSC evidence | Target URL | Action |
|---|---|---|---|
| "how far is AlUla from Madinah" (EN+AR) | 816 + 461 impressions, positions 8-11 | /blog/madinah-to-alula-by-road-guide/ | Done: title answers, description now adds the booking hook. Watch CTR. |
| Jeddah/Riyadh/Hail to AlUla "how many hours" (AR) | 104-137 impressions each, positions 7-11 | the AR route pages | Titles already carry hours. Re-check CTR in 4 weeks. |
| Riyadh-Jeddah "by car" | 81 + 58 impressions | riyadh-to-jeddah guides | Pending: check snippet wording |
| "airport transfers saudi arabia" | position 53, 36 impressions | homepage | Needs authority, not on-page work |

Hypothesis only (no impressions yet): the five new routes below. No search volume data was available (no Ahrefs or Keyword Planner access).

## 4. New page opportunities

Done 2026-12-10: Jeddah-Tabuk, Taif-Abha, Abha-Jazan, Madinah-Hail, Riyadh-Najran (EN+AR).
Candidates, only after the five show impressions: Jeddah-Hail, Makkah-Abha, Riyadh-Al Baha, Taif-Al Baha. Do not add reverse-direction pages without query evidence (cannibalization risk).

## 5. Verification log

| Date | Task | Result |
|---|---|---|
| 2026-12-10 | Five premium routes, 13 inbound links | tsc clean for these files, seo-growth + blog tests pass, production build OK, audit 512 URLs all 0, live 10/10 URLs 200 with canonical, 20 sitemap entries |
| 2026-12-10 | Madinah-AlUla guide descriptions | tests pass, live commit 41f7230 |
| 2026-12-10 | IndexNow | 12 URLs accepted, HTTP 200 |

Known test failures in a clean checkout: enquiry/CRM/PDF tests need Supabase env and `@react-pdf/renderer`; unrelated to content changes.

## 6. Completed tasks

1. Premium long-route pass (commit 775dd93, live). Source for distances: OpenStreetMap routing (OSRM), city centre to city centre, 2026-12-10. Replace with Google Maps figures if the owner prefers.
2. Meta description booking hook on the Madinah-AlUla guide (commit 41f7230, live).
3. IndexNow for the 12 changed URLs.

## 7. Blocked tasks and exact owner actions

1. GA4 key events: Admin, Events, switch on "Mark as key event" for generate_lead, whatsapp_click, phone_click, form_submit, quote_request.
2. Link Search Console in GA4: Admin, Product links, Search Console links.
3. Redirect chain: in the Vercel project, Domains, make `www.ridesaudi.com` the primary domain and set the apex to redirect to it directly. The remaining hop (www to /en/) is the app's locale redirect; changing it to a rewrite is a structural change and needs a separate decision and rollback plan.
4. Route prices: owner to supply per route and vehicle (src/content/prices.ts stays owner-only).
5. Google Search Console Request Indexing: retry later; log in docs/leads/INDEXING_QUEUE_2026-11-29.md.

## 8. Next task (resume here)

Task: GA4 conversion events. After the owner marks key events, wait 7 days and read landing-page conversion rates; then decide which route pages need CTA changes. Do not redesign pages before conversion data exists.
Backup task if tracking stays blocked: verify the GTM container actually forwards the dataLayer events (needs GTM access).
