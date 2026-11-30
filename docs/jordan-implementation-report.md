# Jordan cluster — implementation report (stage 1, 2026-11-30)

Branch `claude/jordan-seo-cluster` (from `vercel-repo/main` 224dce7). **Not deployed.** Deploying needs the owner's explicit OK (push to `vercel-repo main`).

## 1. What was discovered

- RideSaudi had **no Jordan page and zero Jordan impressions** in the GSC exports, so there were no rankings to protect.
- The sister site's CRM shows real demand: **19 of 515 leads (3.7%) were Jordan-related, all cross-border**, concentrated in four corridors (Tabuk ⇄ Aqaba, NEOM/Haql ⇄ Aqaba, Tabuk ⇄ Amman, Riyadh ⇄ Amman). One Aqaba → NEOM job was confirmed and one Aqaba → Tabuk job completed. **No lead asked for a trip inside Jordan.**
- Autocomplete (EN + AR) confirms "by car / by road / توصيل / بر" demand on the same corridors; Jeddah/Madinah/Dammam → Amman are mostly flight searches.
- Three crossings matter, and each fits different trips: Al-Haditha/Al-Omari (interior, Riyadh), Halat Ammar/Al-Mudawwara (Tabuk–Amman), Haql area/Al-Durra (Aqaba coast).
- The sister site already has about 16 Jordan route pages, so RideSaudi was built with a different angle and fewer, deeper pages (see cannibalization audit).
- **No search-volume, KD or backlink data was available** (no Keyword Planner/Semrush/Ahrefs/GA4 access). None is stated anywhere.

## 2. What was implemented

| File | Change |
|---|---|
| `src/content/jordan.ts` (new) | 5 pages × EN + AR, sources and unverified items documented in the header; `applyJordan()` adds contextual links from 4 existing pages and Jordan to the cross-border hub list and description |
| `src/content/registry.ts` | Registers the pages and runs `applyJordan` |
| `src/content/auto-links.ts` | Anchors for Amman, Aqaba, NEOM and "Saudi Arabia to Jordan" (links only to already-related pages) |
| `src/content/route-prefill.ts`, `location-prefill.ts` | Form and WhatsApp prefill for the 4 routes and the country page |
| `src/lib/schema.ts` | `areaServed` = Saudi Arabia + Jordan on the Jordan pages |
| `docs/jordan-*.md/csv`, `docs/verification-report.md` | Research, map, audits, open owner questions |

## 3. URLs created (EN; Arabic mirrors each under `/ar/`)

| URL | Primary keyword (EN / AR) | Secondary |
|---|---|---|
| /en/services/cross-border-transfers/jordan/ | saudi arabia to jordan by car / توصيل من السعودية الى الاردن | jordan to saudi arabia by road; jordan saudi border crossing |
| /en/services/intercity-transfers/tabuk-to-amman/ | tabuk to amman by car / من تبوك الى عمان الاردن بالسيارة | amman to tabuk; halat ammar; tabuk to jordan by road |
| /en/services/intercity-transfers/tabuk-to-aqaba/ | tabuk to aqaba by car / من تبوك الى العقبة | aqaba to tabuk; tabuk to aqaba distance |
| /en/services/intercity-transfers/neom-to-aqaba/ | neom to aqaba / توصيل من حقل الى العقبة | haql to aqaba; aqaba to neom; durra border |
| /en/services/intercity-transfers/riyadh-to-amman/ | riyadh to amman by car / من الرياض الى عمان بر | amman to riyadh by road; al haditha border; qurayyat to amman |

## 4. Pages intentionally rejected or held

Rejected: the whole `/jordan/` domestic tree (private driver/sedan/SUV/chauffeur Jordan, Queen Alia and Aqaba airport pages, Amman–Petra/Dead Sea/Wadi Rum, Aqaba–Petra/Wadi Rum). There is no verified partner licensed inside Jordan, no first-party demand, and "driver" pages attract driver-only intent. Separate reverse-direction pages and separate Haql/NEOM pages were merged as near-duplicates. Riyadh–Aqaba was rejected. **Held for evidence:** Madinah, Jeddah, Dammam, AlUla ⇄ Amman, Al-Qurayyat ⇄ Amman, and a border-crossing guide. Full reasons: `jordan-url-architecture.md`, `jordan-route-opportunities.csv`.

## 5. Existing URLs protected

No URL was removed, renamed or redirected. Existing pages changed: the cross-border hub (Jordan added to its list and meta description), and one appended sentence with links on Tabuk city, Tabuk airport, Riyadh–Tabuk and Riyadh city (their titles, H1s and other content are unchanged). Indexability audit: every bucket 0 across all 430 URLs. Nothing on the sister site was touched.

## 6. Depends on operational verification (owner)

1. **Vehicle and driver crossing:** can a partner car/driver cross into Jordan (per crossing), or is there a handover at the border? Pages currently say "stated in your quotation". Once confirmed, the pages can say so, which is a strong conversion point.
2. Pickups inside Jordan (Amman, Queen Alia, Aqaba, King Hussein Airport) for southbound trips.
3. Stops at Petra/Wadi Musa or onward to Wadi Rum within a cross-border trip.
4. Overnight arrangements on Riyadh–Amman.
5. Business owned photos (Aqaba, border road), if any.
6. Whether a partner can do trips **inside** Jordan. Only then does the rejected domestic cluster become eligible.

## 7. Monitor (GSC + GA4)

- GSC → Pages: the 10 URLs' indexing status (Discovered vs Indexed) weekly for 4 weeks.
- GSC → Queries filtered to `amman|aqaba|jordan|haql|neom|عمان|العقبة|الاردن|حقل`: impressions, position, and queries that land on the wrong page (e.g. "amman to tabuk" on the country page means a reverse page may be justified).
- GA4/GTM: `whatsapp_click`, `quote_form_start`, `quote_form_success`, `generate_lead` with `page_path` containing `/jordan/`, `-to-amman/`, `-to-aqaba/`; vehicle chosen in CRM enquiries.
- CRM: count Jordan enquiries and confirmed bookings by corridor; compare with the sister site to watch for overlap.
- Stage 2 trigger: any held route with ≥ 50 impressions/month or a real enquiry.
