# Jordan cluster — URL architecture (2026-11-30)

## Decision

The `/en/jordan/...`, `/en/cross-border/...` and `/en/routes/...` trees in the brief were **not used**:

- The site already has a live, indexed cross-border convention (`/services/cross-border-transfers/{country}/` + `/services/intercity-transfers/{a}-to-{b}/`), and the owner decided on 2026-11-15 not to move routes to `/routes/`. A second tree would split topical signals and add redirects for no gain.
- A `/jordan/` tree implies RideSaudi operates inside Jordan. No first-party lead asked for that and no Jordan-licensed partner is confirmed, so building it would break SEO-RULES §1 and §3 (real capability, no invented facts).

## Built (stage 1): 5 pages × EN + AR = 10 URLs

```
/en/services/cross-border-transfers/                      (existing hub, now lists Jordan)
└── /en/services/cross-border-transfers/jordan/           NEW  country page: 3 crossings, both directions
    ├── /en/services/intercity-transfers/tabuk-to-amman/  NEW  Halat Ammar / Al-Mudawwara
    ├── /en/services/intercity-transfers/tabuk-to-aqaba/  NEW  Al-Durra or Al-Mudawwara
    ├── /en/services/intercity-transfers/neom-to-aqaba/   NEW  NEOM area + Haql, Al-Durra
    └── /en/services/intercity-transfers/riyadh-to-amman/ NEW  Al-Haditha / Al-Omari
```
Arabic mirrors every path under `/ar/`. The route pages' breadcrumb parent is the Jordan country page.

### Why one page per corridor, not one per direction

Both directions share the road, crossing, documents and vehicle choice; separate "A to B" and "B to A" pages would be near-duplicates (the pattern Google treats as doorway pages). Each corridor page has distinct "outbound" and "return" sections and answers both directional queries. This matches the live Riyadh-to-Doha pattern. If GSC later shows a reverse query (e.g. "amman to tabuk") with its own impressions and an unmet need, a reverse page can be added at `/services/intercity-transfers/amman-to-tabuk/` with genuinely different content.

### Why NEOM and Haql share one page

The two searches lead to the same crossing (Al-Durra) and the same 30 km run into Aqaba. The difference is the pickup point, which the page handles with an exact-pickup section. Two pages would duplicate.

## Rejected or held

| Proposed URL | Status | Reason |
|---|---|---|
| /en/jordan/ hub, /private-transfers/, /private-driver/, /private-sedan/, /private-suv/, /luxury-chauffeur/ | Rejected | No verified service inside Jordan; "driver" pages also attract driver-only/job intent (owner rule 2026-11-14) |
| /en/jordan/airport-transfers/, /queen-alia-airport-transfer/, /aqaba-airport-transfer/ | Rejected | Jordan-domestic; QAIA and King Hussein Airport are covered as *pickup points* for trips into Saudi Arabia on the corridor pages |
| /en/jordan/routes/amman-to-petra, -aqaba, -dead-sea, -wadi-rum; aqaba-to-petra, -wadi-rum | Rejected | Jordan-domestic; 0 first-party leads; Petra and Wadi Rum covered as stops on cross-border trips |
| /en/cross-border/jordan-to-saudi-arabia/ and /saudi-arabia-to-jordan/ | Merged | One country page covers both directions |
| /en/routes/aqaba-to-neom/, /neom-to-amman/, /amman-to-neom/ | Merged / held | Aqaba-to-NEOM is in neom-to-aqaba; NEOM ⇄ Amman has no lead and is held |
| /en/routes/riyadh-to-amman/ (and reverse) | Built under the existing path | — |
| madinah-to-amman, jeddah-to-amman | Held (P2) | Flight intent dominates; build when GSC impressions or leads appear |
| dammam-to-amman, alula-to-amman/aqaba/petra, riyadh-to-aqaba | Held (P3) or rejected | Weak demand |
| Supporting guide "Saudi Arabia to Jordan by road: border crossing guide" | Stage 2 candidate | The country page already answers the core questions; build the guide if GSC shows informational queries |

## Hreflang, canonical, sitemap

Handled by the existing system: self-canonical, reciprocal `en`/`ar`/`x-default` in HTML and sitemap, `lastmod` 2026-11-30, routes in `routes-en.xml`/`routes-ar.xml`, country page in `pages-*.xml`, all listed in `/llms.txt`.
