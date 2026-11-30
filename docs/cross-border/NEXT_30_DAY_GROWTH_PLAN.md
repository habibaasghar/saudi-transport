# Next 30 days: cross-border leads (from 2026-11-30)

Target: 2–3 qualified cross-border enquiries per day is the business goal; it depends first on indexing, which is not guaranteed.

## Days 1–3 (after deploy)
- Deploy to `main`; verify the 15 cluster URLs live (200, canonical, new content) and run the indexability audit against production.
- IndexNow for the 30 changed URLs; resubmit sitemap; Request indexing for the 8 URLs listed in INDEXING_AND_CANONICAL_AUDIT.md as quota allows.
- One live test enquiry from `/en/services/intercity-transfers/al-ahsa-to-doha/?rs_test=1` → confirm CRM row `service_key = crossborder`, alert email, customer ack.
- In GA4: create an exploration filtered on `page_group = cross_border` for `generate_lead`, `whatsapp_click`, `quote_form_start`.

## Owner inputs that unlock the most leads
1. **"From" prices** per vehicle for P1 routes (Khobar/Dammam→Bahrain, Al Ahsa/Dammam→Doha, Riyadh→Doha, Dammam→Kuwait, Riyadh→Dubai). Competitors show prices; we don't.
2. Which partners hold cross-border permissions, per country, and whether the same car crosses or changes at the border (lets us replace "the quote states it" with a firmer line).
3. Vehicle specs/photos for GMC Yukon / XL, Suburban, Tahoe, Land Cruiser, S-Class (needed before vehicle pages).
4. Oman (Riyadh→Muscat via the Empty Quarter road): do partners cover it?
5. Vercel env `NEXT_PUBLIC_SUPABASE_*` so `/admin` works.

## Days 4–14
- Weekly GSC check: queries containing dubai/doha/qatar/bahrain/kuwait and Arabic equivalents; pages in "Crawled – not indexed".
- If a reverse query gets ≥ 50 impressions/28 days, consider a separate reverse page (see URL architecture).
- Backlinks: GCC/Eastern Province directories and expat forums answers (no paid links), per BACKLINK_KIT.
- Merge the Jordan cluster from the parallel session and link it from the hub's route list.

## Days 15–30
- Add prices to `src/content/prices.ts` as soon as supplied (PriceFrom shows them automatically).
- Riyadh→Muscat page if partner coverage confirmed (autocomplete demand exists).
- Rewrite titles toward "taxi price / car service" phrasing only if GSC shows those queries reaching our pages (owner avoids taxi positioning).

## What to monitor for 7 days after deploy
- Live status of the 15 URLs (daily audit), sitemap fetch in GSC.
- GSC impressions for cross-border queries (expect zero until pages index).
- GA4: `page_group=cross_border` page views, `whatsapp_click`, `quote_form_start`, `generate_lead`.
- CRM: rows with `service_key=crossborder`; reply time vs the 15-minute promise.
- Server logs for `[enquiry] database write failed` or `alert email failed`.
