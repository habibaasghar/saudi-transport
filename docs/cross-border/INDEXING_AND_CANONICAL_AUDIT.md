# Indexing and canonical audit (2026-11-30)

## Production crawl checks (live site, 30 Nov 2026)
| Check | Googlebot UA | Bingbot UA | Browser |
|---|---|---|---|
| /en/services/cross-border-transfers/ | 200 | 200 | 200 |
| /en/services/intercity-transfers/riyadh-to-dubai/ | 200 | 200 | 200 |
| /robots.txt | 200 | 200 | 200 |
| https://ridesaudi.com/ | 308 → www | 308 → www | 308 → www |
No 403 for crawlers on the current deployment.

## Local production build (this branch)
`node scripts/indexability-audit.mjs http://localhost:3457`: **424 URLs**, status 0, robots 0, X-Robots 0, canonical 0, hreflang 0, Link header 0, fewInlinks 0, sitemap mismatches 0.
Rendered check of `/en/services/intercity-transfers/al-ahsa-to-doha/`: `index, follow`, self-canonical, hreflang EN/AR/x-default, JSON-LD WebSite, Organization, WebPage, Service, BreadcrumbList, FAQPage; in `sitemaps/routes-en.xml` and `/llms.txt`.
5-word-shingle similarity of every cross-border page to its closest page: max 0.13 EN, 0.12 AR (target < 0.30).

## Search Console status buckets
Fresh GSC data could not be read in this session (signed out). Last reading, 27 Nov 2026:
| Bucket | Count | Cross-border relevance |
|---|---|---|
| Indexed | 7 of 337 | none of the cross-border URLs known to be indexed |
| Discovered – currently not indexed | 324 | includes the cross-border hub, countries and routes (not individually inspected) |
| Crawled – currently not indexed | not reported in 27 Nov notes | to check |
| Duplicate without user-selected canonical | none reported | – |
| Alternate page with proper canonical | expected for `http://ridesaudi.com/` variants | homepage still shows impressions under the old http URL |
| Blocked by robots | 0 | – |
| Soft 404 / 5xx | 404 fix shipped d4797b8; live `/admin` 500 is noindex/private | – |

## What actually limits indexing
"Discovered – not indexed" at this scale means Google has not prioritised crawling the site: low trust (0 backlinks), new domain content volume, and quota limits on manual requests. On-page work raises quality signals but will not by itself move 324 URLs.

## Actions for the owner (in this order)
1. Resubmit `https://www.ridesaudi.com/sitemap.xml` in GSC after deploy.
2. URL Inspection → Request indexing (when quota allows), cross-border first: `/en/services/cross-border-transfers/`, `/ar/services/cross-border-transfers/`, `/en/…/al-ahsa-to-doha/`, `/ar/…/al-ahsa-to-doha/`, `/en/…/dammam-to-bahrain/`, `/en/…/riyadh-to-doha/`, `/en/…/dammam-to-kuwait-city/`, `/ar/…/dammam-to-doha/`.
3. Send changed URLs to IndexNow (`node scripts/indexnow.mjs`) right after deploy (Bing/Yandex).
4. Backlinks from the backlink kit (docs/leads/BACKLINK_KIT_2026-11-28.md), especially Eastern Province and GCC directories, which also help the cross-border pages.
No guarantee of indexing is implied.
