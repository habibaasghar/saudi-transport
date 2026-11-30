# Implementation changelog: cross-border pass (2026-11-30)

Branch `claude/cross-border-transfers`, based on `vercel-repo/main` 224dce7. **Not deployed.**

## Content (`src/content/cross-border.ts`, wired in `registry.ts`)
- Hub `/services/cross-border-transfers/` EN + AR rewritten: new title/description/H1/answer, 8 sections, 11-row verified crossing table, checklist, 7 FAQs, related links to all 10 routes and the GMC/Staria pages.
- Country pages UAE, Qatar, Bahrain, Kuwait: distance table by starting city, routes list, reverse-direction section with official links; Bahrain causeway-licensing section; 1 FAQ each; UAE "instead of publishing estimates" sentence replaced.
- Route pages: riyadh-to-dubai, riyadh-to-abu-dhabi, dammam-to-dubai, riyadh-to-doha, dammam-to-doha, dammam-to-bahrain, riyadh-to-kuwait-city — figures replaced with Google Maps 30 Nov 2026 data in text and FAQs, plus a facts table; riyadh-to-dubai gets a GMC/Suburban FAQ.
- New pages (EN + AR): `/services/intercity-transfers/al-ahsa-to-doha/`, `/services/intercity-transfers/dammam-to-kuwait-city/` (prefill, hero image, prices placeholder, sitemap, llms.txt automatic).
- New inline body links to the new pages from: Al Ahsa city, dammam-to-doha, riyadh-to-kuwait-city, Dammam airport, Jubail city.
- All 15 cluster pages switch to service `crossborder`.

## Code
- `src/content/inline-links.ts`, `src/components/RichText.tsx`: `[text](https://…)` outbound links to official portals (new tab, rel=noopener); internal-link validation unchanged.
- `src/lib/site.ts`, `src/content/types.ts`: `crossborder` service.
- `messages/en.json`, `messages/ar.json`: service label, cross-border notes label/hint, `contact.whatsappCrossBorder`.
- `src/components/EnquiryForm.tsx`: cross-border notes label + hint.
- `src/components/ContactCta.tsx`, `ServicePageView.tsx`: cross-border WhatsApp template on cross-border pages.
- `src/lib/analytics.ts`: `pageGroup()`; `page_group` + `language` on every event.

## Verification
- `tsc --noEmit`: pass. ESLint on changed files: 0 errors.
- `vitest`: 79 pass, 7 skipped, 10 fail only for missing `DATABASE_URL` (pre-existing local limitation).
- `next build`: pass. Indexability audit: 424 URLs, all buckets 0. Similarity max 0.13.

## Facts sourced
- Distances/times: Google Maps in-app browser, 30 Nov 2026 (listed per table with source line).
- Causeway licensed-taxi permission: official Bahrain Ministry of Transportation and Telecommunications announcement, 5 Sep 2026, in coordination with Saudi TGA (https://www.mtt.gov.bh/news/transportation-ministry-announces-licensed-taxis-permitted-transport-passengers-king-fahd). Copy states it as a permission for licensed taxis, not an exclusive rule.
- Official portals: ksavisa.sa, icp.gov.ae, u.ae, portal.moi.gov.qa, hayya.qa, evisa.gov.bh, kfca.sa, moi.gov.kw (reachable 30 Nov 2026).
- Vehicle types: owner brief 30 Nov 2026 (partner network). Capacities published only for Staria (owner-confirmed 18 Nov).
