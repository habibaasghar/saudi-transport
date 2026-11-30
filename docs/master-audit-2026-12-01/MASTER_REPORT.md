# RideSaudi master SEO, indexing and conversion audit — 2026-12-01

Base: `vercel-repo/main` 24cb851 (live). Branch `claude/saudi-transfer-seo-optimization-457df7`.
Canonical domain: **https://www.ridesaudi.com/** (`/en/` and `/ar/`). The apex and http redirect to it with 308s.

Evidence used:
- A live crawl of all 428 sitemap URLs on 2026-12-01, with Googlebot, Bingbot and browser user agents.
- Search Console (Domain property), read in the built-in browser on 2026-12-01: Page indexing, Crawl stats, Performance for 28 days, URL Inspection.
- The repository code.

Not available, so not used:
- Ahrefs, Semrush and Keyword Planner (no access was connected).
- GA4 reports (no API access).
- **No search volumes are quoted in this report.** Where demand is discussed, the evidence is GSC queries or the absence of data.

The per-URL inventory is in [URL_INVENTORY.csv](URL_INVENTORY.csv): 428 rows with type, status, canonical, title, H1, words, in-content inlinks, GSC index state and clicks, conversion potential and recommended action.

---

## Report 1 — Website SEO audit (summary)

| Check (all 428 sitemap URLs) | Result |
|---|---|
| HTTP status to Googlebot UA | 428 × 200 |
| HTTP status to Bingbot UA | 428 × 200 (5 local timeouts re-tested → 200) |
| Robots meta | none = index,follow on all 428 |
| Self-referencing canonical | 428/428 |
| Duplicate `<title>` / duplicate H1 | 0 / 0 |
| Main-content words | min 546, median 1,193 |
| Pages with < 3 in-content inbound links | 0 |
| Internal links to non-sitemap URLs (redirects/404) | 0 |
| robots.txt | Allows all; disallows only `/api/` and `/admin/`; points at the sitemap index |
| Sitemaps | Index + 14 child sitemaps; every sitemap file sends `X-Robots-Tag: noindex` |
| Slashless / uppercase URLs | 308 / 301 in one hop to the canonical |
| Rendering | Pages are prerendered (`X-Nextjs-Prerender: 1`, `X-Vercel-Cache: HIT`); the content is in the HTML without JS |

Page mix:
- 104 intercity routes
- 20 cross-border routes
- 28 airport pages
- 40 city pages
- 12 tourism/city pages
- 16 Umrah pages
- 4 vehicle pages
- 10 luxury pages
- 80 hub/service pages
- 64 guides
- 42 heavy-transport pages
- 4 legal pages
- 2 home pages
- 2 partner pages

Conclusion: **no on-page or technical blocker to indexing was found.** None of the 428 pages needs to be merged, redirected or set to noindex.

## Report 2 — Google indexing recovery

Search Console on 2026-12-01:
- **13 indexed.**
- **378 "Discovered – currently not indexed".**
- **0 "Crawled – currently not indexed".**
- 3 "Page with redirect".

### Crawler access (the 403 concern)

- In Search Console Crawl stats (90 days) there are 346 requests: **200 72%, 301 24%, 302 3%, 5XX 2%, and no 403 at all.** Average response time is 151 ms.
- The only 5XX URL was `/favicon.ico`, on 8 and 25 Nov. It was fixed on 26 Nov (it returns 200 now).
- The live test sent all 428 URLs with Googlebot and Bingbot user agents, and every one returned 200.
- `src/proxy.ts` has no user-agent, bot or rate-limit rule. Security headers do not block crawlers. Hosting is Vercel (region icn1), with no Cloudflare in front.
- Verdict: **legitimate crawlers are not blocked.** The earlier 403s were IndexNow key failures before the key file existed (26 Nov), not page blocks.

### Root cause of non-indexing

The cause is crawl demand, not page quality.
- Only 12% of Google's 346 requests were HTML, which is about 40 page fetches in 90 days.
- 93% of crawls are refreshes of pages Google already knows. Discovery crawls are 7%.
- Google has not fetched the 378 pages at all, which is why "Crawled – not indexed" is 0. It has not judged them.
- For a new domain with 0 external links and no Google Business Profile, Google assigns very little crawl demand.

### What was checked per URL, and its status

| Check | Status |
|---|---|
| Server response | 200 on all 428 |
| Canonical | Self, on all 428 |
| Sitemap inclusion | All 428, with real lastmod |
| Internal links | ≥3 in-content links on all 428 |
| Links from indexed pages | The 10 indexed home and guide pages link in body text to 5–22 money pages each (JED–Makkah, Makkah–Madinah, Riyadh–Dammam, airports, AlUla routes …) |
| Uniqueness | No duplicate titles or H1s; the earlier similarity audit max was 0.25 |

### Stale index entries (no action needed)

These will drop out without any action:
- `/en/blog/riyadh-to-jeddah-by-road-guide` (no slash) is listed as indexed, but it 308s live.
- `sitemap.xml` is listed as indexed (last crawled 8 Nov), but it now sends `X-Robots-Tag: noindex`.
- Google still shows the homepage under the old `https://ridesaudi.com/` (14 of 20 clicks) and `http://ridesaudi.com/`. Both 308 to www; Google will merge them as it recrawls.

### Remaining blockers, which are outside the code

1. **Authority.** The site has 0 external links. Use the backlink kit in `docs/leads/BACKLINK_KIT_2026-11-28.md`, honest listings only.
2. **Google Business Profile** and Bing Places. Bing Places is paused until the owner provides a real address.
3. **Request indexing.** The owner does this daily in GSC, using `docs/leads/INDEXING_QUEUE_2026-11-29.md`. "Quota exceeded" resets every 24 h.

Adding more pages makes the backlog worse. That is why no new pages were added in this pass.

## Report 3 — Route keyword research (evidence-based)

The only real query data available is GSC for 28 days: 20 clicks, 841 impressions, CTR 2.4%, position 12.8.

Demand evidence:
- Madinah ↔ AlUla distance queries, EN and AR, are about 75% of all impressions. The query intent is informational: the guide ranks at positions 8–10.
- "airport transfers saudi arabia" and variants rank at positions 25–87.
- "riyadh to jeddah by car" ranks at position 12.
- "transport saudi arabien" (German) ranks at position 23.

Commercial route queries do not show yet, because those pages are not indexed.

Priority without invented volumes, based on intent, existing pages and operational fit:

| Route group | Existing page | Priority | Note |
|---|---|---|---|
| Jeddah/JED ↔ Makkah, Makkah ↔ Madinah, JED ↔ Madinah | Yes, both directions | P1 | Highest commercial intent; Umrah families; GMC/Staria fit |
| Riyadh ↔ Dammam / Khobar / Jeddah / Makkah / Madinah | Yes | P1 | Business and family; sedan and GMC |
| Madinah/Jeddah/Riyadh ↔ AlUla, Tabuk ↔ AlUla | Yes | P1 | Only proven impressions (AlUla) |
| Riyadh ↔ Qassim/Buraidah, Riyadh ↔ Jazan, Makkah ↔ Yanbu, Dammam ↔ Makkah/Madinah | **No** | P2 — after crawl backlog clears | Real long-distance private-car routes |
| Abha ↔ Khamis Mushait / Jazan / Najran / Al Baha / Taif | **No** (Abha city page exists) | P2 | Khamis is part of the Abha metro → city page, not a route page |
| AlUla ↔ RSI, RSI ↔ AMAALA / Umluj | **No** | P3 — gated | Resort access is controlled by the developer; partner coverage is unconfirmed (owner question) |
| Riyadh ↔ Hofuf, Dammam ↔ Hofuf | Covered by Al Ahsa pages | Do not build | Hofuf is Al Ahsa's main city; a separate page would be a duplicate |
| Dammam ↔ Khobar ↔ Dhahran | Covered by city pages | Do not build | One metro area; route pages would be doorway pages |
| AlUla → Hegra / Elephant Rock / Maraya | Covered by AlUla tourism page | Do not build | Sites inside AlUla; ticketed access goes through the official operator |

## Report 4 — Location topical authority map

These already exist for Riyadh, Jeddah, Makkah, Madinah, Dammam, Al Khobar, Abha, AlUla, Tabuk and Yanbu:
- a city page
- an airport page
- intercity routes in both directions
- vehicle pages (GMC, Staria)
- luxury pages
- Umrah pages
- guides

The hub-and-spoke links are verified by the crawl.

Gaps:
- **AlUla:** RSI and AMAALA spokes. Gated on owner confirmation.
- **Abha:** the southern routes (P2).
- **Qassim:** a Riyadh–Buraidah route (P2).

## Report 5 — URL architecture

See `URL_INVENTORY.csv`. The structure is kept as it is:
- `/{en,ar}/services/{intercity-transfers|airport-transfers|city-transport|umrah-transport|tourism-transport}/…`
- `/{en,ar}/fleet/…`
- `/{en,ar}/blog/…`
- `/{en,ar}/luxury-transportation/…`

No URL changes are recommended. Moving ranking URLs now would reset the little crawl history the site has.

## Report 6 — Technical implementation (this pass)

| Issue | Business/SEO impact | Fix | Files | Testing |
|---|---|---|---|---|
| GA4 could not report which vehicle visitors want (brief Phase 13 `vehicle_selection`) | Can't see GMC/Staria/sedan demand per route or page group | New `vehicle_selection` event when a vehicle card is picked. `quote_form_success` and `generate_lead` now carry `vehicle` (fleet key only: sedan, gmc, staria, any, other; never free text) | `src/components/EnquiryForm.tsx`, `src/content/fleet.ts` (`vehicleKey`), `src/lib/analytics.ts` (doc) | `tests/vehicle-key.test.ts` (3 tests); typecheck, lint, build |

No database changes were made.

## Report 7 — Booking and CRM integration

Audited in code. It was already complete before this pass:
- Two-step form: pickup, drop-off, date, time, passengers, luggage, small bags, child seats, vehicle cards, one-way or return with conditional return date and time, flight number, name, email, WhatsApp with validation.
- Server-side validation, honeypot plus time-to-fill check, rate limit, and a duplicate-submit guard.
- Leads go to the `inquiries` table with RS-YYMM-NNNN IDs, source page, landing URL, and UTM, gclid, gbraid, wbraid, msclkid and fbclid attribution.
- Alert and customer emails; a WhatsApp follow-up prefilled with the reference.

Previous live proofs (see `docs/booking-system/BOOKING_SYSTEM_REPORT.md`): RS-2611-0004, -0006..8, -0017 and -0030 were saved, and the alert emails arrived.

No new live test lead was sent in this pass, because nothing in the backend changed.

CRM statuses differ from the brief, which wants Negotiation, Completed and Spam:
- The existing statuses are: new, contacted, waiting_for_details, checking_availability, preparing_quotation, quotation_sent, follow_up_required, accepted, booked, lost, cancelled.
- Adding `negotiation`, `completed` and `spam` needs an additive `ALTER TYPE … ADD VALUE` migration on production. That needs the owner's OK, so it was **not done**.

**Blocker:** live `/admin` cannot be used until `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are added in Vercel.

## Report 8 — Analytics and conversion tracking

Brief name → event in the site:

| Brief name | Site event |
|---|---|
| booking_form_view | `quote_form_view` |
| booking_form_start | `quote_form_start` |
| booking_form_submit | `quote_form_submit` |
| booking_confirmation | `quote_form_success` (backend-accepted) |
| generate_lead | `generate_lead` (backend-accepted, once per session) |
| quote_request | `quote_request` |
| whatsapp_click | `whatsapp_click` |
| phone_click | `phone_click`, `phone_copy` |
| vehicle_selection | **new** `vehicle_selection` |

The existing names were kept, because renaming would break GA4 history. Every event carries `page_group` (route, airport, city, umrah, vehicle, guide, cross_border, home).

A confirmed booking is a CRM status, not a page event.

Offline or enhanced conversions are not implemented. They need Google Ads, the consent setup and the owner's decision.

## Report 9 — International SEO

- EN/AR pairs with hreflang `en`, `ar` and `x-default` are on every page; canonicals are consistent; the Arabic layout is RTL.
- The data shows Arabic demand is real: the AR AlUla guide has 455 of the 841 impressions.
- One German query ("transport saudi arabien") appeared. That is not enough to justify a German version, and the brief also says not to create one without localized value.
- No country-specific versions are recommended.

## Report 10 — Action plan

**Done (this pass):**
- Full live crawl audit of 428 URLs, plus the Googlebot/Bingbot access check.
- GSC indexing, crawl and performance review.
- URL inventory CSV.
- The `vehicle_selection` tracking change.

**Owner actions (highest impact first):**
1. Add the Supabase environment variables in Vercel so `/admin` works and leads can be worked.
2. Google Business Profile, then Bing Places, with a real address.
3. Each day, request indexing for 8 URLs from `docs/leads/INDEXING_QUEUE_2026-11-29.md`.
4. Backlinks from the backlink kit (genuine directories, partners, tourism listings).
5. Answer the open questions in `docs/verification-report.md`: prices, GMC capacity, Staria seats, partner coverage for Umluj/RSI/AMAALA.

**Next development, in order:**
1. Once indexing reaches at least about 100 pages, build the P2 routes: Riyadh–Buraidah, Riyadh–Jazan, Makkah–Yanbu, the Abha cluster, Dammam–Makkah/Madinah.
2. After the owner confirms RSI/AMAALA coverage, build the RSI airport page.
3. With the owner's OK, the CRM status migration (negotiation, completed, spam).
