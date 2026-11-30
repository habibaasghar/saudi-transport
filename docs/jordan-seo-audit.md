# Jordan SEO — baseline audit (2026-11-30)

Branch `claude/jordan-seo-cluster`, based on `vercel-repo/main` @ 224dce7 (production). Nothing was deployed.

## 1. Data that exists, and data that does not

| Source | Status | Used for |
|---|---|---|
| Repository (Next.js app, content registry) | Read in full for routing, sitemap, schema, links, forms | Architecture, implementation |
| GSC Performance exports (`seo/` 2026-11-24, `ahref reports/` 2026-11-18) | Read. **No query contains Jordan, Amman, Aqaba, Petra, Haql or NEOM.** Countries file has no Jordan row. | Confirms RideSaudi has **zero** Jordan visibility today; nothing ranking can be harmed |
| Sister-site CRM export (TaxiSaudiArabia, `exports/backup-2026-11-21`) | Read, **aggregate counts only** (no personal data copied) | First-party demand: the strongest evidence available |
| Google Autocomplete EN + AR (`suggestqueries`, 2026-11-30) | 475 unique suggestions collected (`docs/jordan-keyword-research.csv`) | Demand *proxy*; wording; intent split |
| Google Keyword Planner, Semrush, Ahrefs, GA4 | **Not connected. No volumes, KD, backlink or traffic numbers are stated anywhere.** | — |
| Live SERPs | Spot checks with web search (see §4) | Competitor patterns |
| Official facts | Visit Jordan border page (2026), Wikipedia "Durra Border Crossing" (rev. 4 Jun 2026), Saudipedia "Al-Haditha Border Port", Rome2Rio distances | Page facts, each attributed on the page |
| Jordan Customs, US Embassy Amman alert (14 Mar 2026) | Fetch failed (connection refused / 403) | Not used; listed as re-check |

## 2. Site architecture (relevant parts)

- Next.js 16.4 App Router, React 19, next-intl 4.14; locales `/en/` and `/ar/` (RTL), trailing slash, unprefixed URLs 308 to `/en/`.
- All service pages come from one typed registry (`src/content/registry.ts`, `ServicePage` in `types.ts`) rendered by `src/app/[locale]/[...slug]/page.tsx` → `ServicePageView`. Build-time `validateRegistry()` fails on unknown links, duplicate titles/descriptions/H1s, < 4 FAQs, Latin text in Arabic answers and descriptions over 175 characters.
- Sitemap index `/sitemap.xml` → 14 child sitemaps with EN/AR alternates and real `lastmod`. `/llms.txt` is generated from the registry. robots.txt allows all crawlers, disallows `/api/` and `/admin/` only (no AI crawler blocked).
- Schema per page: Organization, WebSite, WebPage, Service, BreadcrumbList, FAQPage (visible FAQs). No ratings or reviews.
- Cross-border convention already live: country pages under `/services/cross-border-transfers/{country}/`, route pages under `/services/intercity-transfers/{a}-to-{b}/`, one page per corridor covering both directions (e.g. `riyadh-to-doha`). Owner decision 2026-11-15: keep `/services/intercity-transfers/`; no `/routes/` migration.
- Conversion stack already present: 2-step enquiry form (pickup, destination, date, time, passengers, luggage, child seats, vehicle, one-way/return, notes, contact), route prefill (`route-prefill.ts`), route-specific WhatsApp messages, GTM + GA4 events (`quote_form_start/submit/success`, `generate_lead`, `whatsapp_click` …) in `src/lib/analytics.ts`, CRM at `/admin`.

## 3. Existing Jordan / cross-border pages on RideSaudi

- **No Jordan page existed.** Jordan was mentioned only in passing (Gulf of Aqaba on Tabuk pages).
- Cross-border hub + Bahrain, Qatar, UAE, Kuwait country pages; Riyadh/Dammam → Doha, Dubai, Manama, Kuwait City routes. These are unaffected apart from the hub listing Jordan (see implementation report).
- Baseline indexability audit on a production build: 420 sitemap URLs, every bucket 0 before the change; 430 after, every bucket 0.

## 4. Demand findings

**First-party (sister-site CRM, Oct–Nov 2026, aggregate):** 19 of 515 leads (3.7%) were Jordan-related. **All 19 were cross-border; none was a trip inside Jordan.**

| Corridor | Leads | Quotations | Notes |
|---|---|---|---|
| Tabuk ⇄ Aqaba | 5 | 2 (1 completed) | + 1 cancelled booking; SUV and sedan |
| Haql / NEOM area ⇄ Aqaba | 5 (incl. Oxagon, Sharma) | 2 (1 confirmed) | B2B project staff pattern |
| Riyadh / Hail ⇄ Amman / "Jordan" | 5 | 0 | VIP SUV, van, bus |
| Tabuk / Turaif ⇄ Amman / "Jordan" | 3 | 0 | SUV, sedan |
| Jeddah → Jordan, AlUla → Petra | 2 | 0 | Hold |

Vehicle requested: VIP SUV most often, then sedan; van/bus for larger groups.

**Autocomplete (proxy):** strong both-direction suggestions for Tabuk ⇄ Amman, Tabuk ⇄ Aqaba, Riyadh ⇄ Amman (EN "by car / by road / drive"; AR "بالسيارة / بر / سفريات / مواصلات / كم ساعة"). Arabic adds Al-Qurayyat → Amman ("توصيل / تكسي من القريات الى عمان") and Haql → Aqaba ("توصيل من حقل الى العقبة"). Jeddah/Madinah/Dammam → Amman are dominated by flight intent. "private driver Jordan", "Queen Alia airport transfer", "Amman to Petra private transfer" show demand, but it is Jordan-domestic demand served by Jordan-based sellers.

**Arabic caution:** "عمان" also means Oman (autocomplete returns "مسقط"). Pages use "عمّان" and "الأردن" together.

## 5. Competitors (patterns only; no text copied)

- **TaxiSaudiArabia (sister site):** ~16 Jordan route slugs (both directions: tabuk-amman, tabuk-aqaba, neom-aqaba, neom-amman, alula-amman, haql-aqaba, medinah-amman, tabuk-petra, tabuk-wadi-rum…) plus border-crossing and cross-border hubs. Taxi positioning; produces most of the leads above.
- **Daytrip, Headout, Viator/AAA listings:** own Jordan-domestic transfers (QAIA → Aqaba, Wadi Rum → Aqaba, King Hussein Bridge → Aqaba) with per-person prices; none lists Tabuk → Aqaba.
- **Rome2Rio, Visit Jordan:** own the informational "distance / how to get there" SERP features.
- Gap RideSaudi can fill: premium private-car pages that answer the *planning* questions (which crossing, which direction, documents, overnight, vehicle size) in both languages, with honest border handling.

## 6. Risks identified

1. **Operational truth:** it is not verified whether a Saudi vehicle/driver may carry paying passengers into Jordan (or a Jordanian one into Saudi Arabia), or whether trips use a handover at the border. Pages say the quotation states this; the owner must confirm (implementation report §6).
2. **Domain overlap with TSA:** see `jordan-cannibalization-audit.md`.
3. **No volume data:** priorities rest on first-party leads + autocomplete. Re-rank after 8–12 weeks of GSC data.
