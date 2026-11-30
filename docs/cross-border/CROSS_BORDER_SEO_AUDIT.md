# Cross-border SEO audit (2026-11-30)

Scope: the cross-border cluster of ridesaudi.com (Saudi Arabia ⇄ UAE, Qatar, Bahrain, Kuwait). Jordan is excluded here because another session is building a Jordan cluster in parallel (worktree `keen-mirzakhani-511ed5`, uncommitted `src/content/jordan.ts`).

## What existed before this work
- Hub `/services/cross-border-transfers/` and 4 country pages (`/bahrain/`, `/qatar/`, `/uae/`, `/kuwait/`), EN + AR, written 2026-11-08.
- 8 route pages under `/services/intercity-transfers/`: riyadh-to-dubai, riyadh-to-abu-dhabi, dammam-to-dubai, riyadh-to-doha, dammam-to-doha, riyadh-to-manama, dammam-to-bahrain, riyadh-to-kuwait-city. One page per pair, covering both directions.
- 4 blog guides: cross-border checklist, Salwa, King Fahd Causeway, Batha.
- All of them return 200 to Googlebot, Bingbot and browsers (re-tested 30 Nov 2026; the old 403 problem is not present). `https://ridesaudi.com/` redirects 308 to `https://www.ridesaudi.com/`, then to `/en/` (two hops, root only).

## Why cross-border inquiries were missing (in order of impact)
1. **Not indexed, so not seen.** Search Console (27 Nov): 7 of 337 URLs indexed, 324 "Discovered – currently not indexed". The 24 Nov exports contain **zero** cross-border queries; impressions come from the AlUla guide and the homepage. A page Google has not indexed cannot produce a lead. This is a site-trust/crawl-priority problem (0 backlinks), not a page-count problem.
2. **The pages were weaker than the SERP.** The hub and country pages were ~250 words and said "we do not publish estimates" for distance and time, the exact facts searchers type ("riyadh to doha by car time", "كم ساعة"). Several route pages quoted wide public ranges ("980 to 1,200 km") or said no figure had been checked.
3. **No clear answer to the buyer's real question:** "does the same car cross the border, and who is allowed to drive it?" From 6 Sep 2026 licensed taxis from both countries may carry passengers across the King Fahd Causeway (official Bahrain MTT announcement, with Saudi TGA); competitors such as Shouf state a vehicle change at the border. Our pages hedged without saying what the quote would tell them.
4. **Lead form did not identify cross-border leads.** Cross-border pages used service "intercity", so CRM rows and GA4 events could not be separated from domestic trips, and the form never asked for nationalities, which a partner needs before quoting a crossing.
5. **Missing shortest-route pages** with clear demand and no competitor page: Al Ahsa → Doha ("hofuf to doha taxi", "توصيل من الاحساء الى قطر") and Dammam → Kuwait ("dammam to kuwait taxi fare", "توصيل من مطار الدمام الى الكويت").

## What GSC data revealed
- 28 days to 24 Nov: 25 queries in total, none cross-border. Countries: Bahrain 11 impressions, Qatar 2, UAE 1 (all non-cross-border queries).
- 27 Nov reading: 16 clicks, 496 impressions, average position 12.3; "Request indexing" quota exceeded.
- Conclusion: there is no ranking data for cross-border terms yet; demand evidence comes from Google Autocomplete (EN + AR, gl=sa, 30 Nov) and SERP checks. See CROSS_BORDER_KEYWORD_RESEARCH.csv.

## Fixes made (see IMPLEMENTATION_CHANGELOG.md)
- Hub rewritten (1,076 EN words): route chooser, crossing table with 11 verified distances, how a cross-border quote works, vehicles, who should drive vs fly, what RideSaudi is and who drives, official-source links, reverse direction, 7 new FAQs.
- Country pages: distance table by starting city, routes list, reverse-direction section with official links, 1 new FAQ each; Bahrain gets the causeway licensing section.
- 7 route pages: unverified ranges replaced by Google Maps figures (30 Nov 2026) in text, FAQ and a new facts table.
- 2 new route pages (EN + AR): al-ahsa-to-doha, dammam-to-kuwait-city, linked from 5 existing pages' body text.
- New form service "Cross-border transfer", cross-border notes prompt, cross-border WhatsApp template, `page_group` on every analytics event.

## Remaining risks
- Indexing remains the binding constraint; content alone will not fix it (see INDEXING_AND_CANONICAL_AUDIT.md).
- Partner cross-border permissions are not verified by us; the copy promises only that the quote states who crosses.
