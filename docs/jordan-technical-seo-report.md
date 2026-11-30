# Jordan cluster — technical SEO report (2026-11-30)

All checks below ran against a **local production build** (`next build` + `next start`) of branch `claude/jordan-seo-cluster`. Production (www.ridesaudi.com) is unchanged until the owner approves a deploy, so live checks are listed under "after deploy".

## Results

| Check | Result |
|---|---|
| `tsc --noEmit` | Pass |
| ESLint | 0 errors; 2 warnings, both pre-existing in files not touched (`BlogView.tsx`, `phase4-cities.ts`) |
| `next build` | Pass, 453 static pages; `validateRegistry()` passed (unique titles, descriptions, H1s, FAQs; ≥ 4 FAQs; links resolve) |
| Vitest | 89 pass / 7 skipped / 11 fail. The 11 failures are DB tests (`inquiry`, `crm`, `enquiry-api`) that need `DATABASE_URL`, which this machine does not have. They do not touch the changed files. `location-prefill` coverage test failed on the new Jordan page and was fixed. |
| `scripts/indexability-audit.mjs` (all sitemap URLs) | 430 URLs (was 420): status 0, robots 0, x-robots 0, canonical 0, hreflang 0, Link header 0, < 3 inlinks 0, sitemap hrefs outside sitemap 0 |
| Status / redirects | All 10 new URLs return 200 directly; unprefixed `/services/...` 308 to `/en/...` in one hop |
| Canonical / hreflang | Self-canonical; reciprocal en/ar + x-default (= /en/) in HTML and in sitemap |
| Sitemap | Routes in `routes-en/ar.xml`, country page in `pages-en/ar.xml`, `lastmod` 2026-11-30 |
| llms.txt | All 10 URLs listed (generated from registry) |
| robots.txt | Unchanged: all crawlers allowed except `/api/`, `/admin/`; no AI crawler blocked |
| Structured data | Organization, WebSite, WebPage, Service, BreadcrumbList, FAQPage (visible FAQs only). `areaServed` now lists Saudi Arabia **and Jordan** for the 5 Jordan pages (fix in `src/lib/schema.ts`). No ratings, reviews or prices. |
| Server rendering | All content, the crossings table and FAQs are in the initial HTML |
| Similarity (5-word shingles vs every page) | EN 0.22–0.27, AR 0.22–0.28 (target < 0.30) |
| Contextual inlinks | Each new page gets ≥ 3 from main content: Jordan page ← hub list, Tabuk airport, all 4 corridor pages; corridor pages ← country page + siblings + Tabuk city / Tabuk airport / Riyadh city / Riyadh–Tabuk |
| Mobile / RTL | Arabic country page checked at 375 px: RTL, breadcrumbs, CTA bar and table (horizontal scroll) correct |
| Conversion | Form prefilled per route (e.g. Tabuk → "Amman, Jordan"); route-specific WhatsApp text to +966 53 854 7672; existing GA4/GTM events unchanged; no old number (`git grep 3544560` empty) |
| Images | None added (honest gap, no stock); no CLS impact |

## Not checked here (needs production or owner access)

- Core Web Vitals (LCP, INP, CLS) on live: run PageSpeed Insights on the 5 EN URLs after deploy. The pages use the same template as existing route pages, with no new client JS.
- GSC URL Inspection, Rich Results Test on live URLs.
- Live form submission → CRM → alert email for a Jordan route (use `?rs_test=1` so GA does not count it).

## After deploy (owner)

1. Submit `https://www.ridesaudi.com/sitemap.xml` in GSC; Request indexing for the 5 EN and 5 AR URLs.
2. Run `node scripts/indexability-audit.mjs https://www.ridesaudi.com` and `node scripts/indexnow.mjs` for the new URLs.
