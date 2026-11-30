# Cross-border URL architecture (decision 2026-11-30)

## Decision: keep the existing structure, do not create `/cross-border-transfers/` or `/routes/`
The brief suggested `/cross-border-transfers/saudi-arabia-to-uae/` + `/routes/riyadh-to-dubai/`. Equivalent pages already exist, are in the sitemap and are self-canonical. Moving them would:
- throw away the crawl history Google already has (the pages are "Discovered", and a move resets that),
- conflict with the owner decision of 2026-11-15 ("keep route URLs under /services/intercity-transfers/, do not migrate to /routes/"),
- add a redirect hop to every internal link and sitemap entry.

Final structure (EN shown; AR is identical under `/ar/`):

```
/en/services/cross-border-transfers/                 hub (rewritten)
├── /bahrain/   ── /services/intercity-transfers/dammam-to-bahrain/   (Dammam, Al Khobar, Dhahran, DMM airport)
│               └─ /services/intercity-transfers/riyadh-to-manama/
├── /qatar/     ── /services/intercity-transfers/al-ahsa-to-doha/      NEW
│               ├─ /services/intercity-transfers/dammam-to-doha/
│               └─ /services/intercity-transfers/riyadh-to-doha/
├── /kuwait/    ── /services/intercity-transfers/dammam-to-kuwait-city/ NEW
│               └─ /services/intercity-transfers/riyadh-to-kuwait-city/
└── /uae/       ── /services/intercity-transfers/riyadh-to-dubai/
                ├─ /services/intercity-transfers/riyadh-to-abu-dhabi/
                └─ /services/intercity-transfers/dammam-to-dubai/
```
Breadcrumbs follow `parent`: Home › Services › Cross-Border Transfers › Saudi Arabia to Qatar › Al Ahsa to Doha.

## Reverse directions
One URL per city pair, with a dedicated reverse section, reverse FAQ and reverse WhatsApp-able wording (owner decision 2026-11-24). Separate `/doha-to-riyadh/` pages are **not** created now because:
- GSC has no reverse-direction impressions yet, so there is no evidence the SERP treats them as a separate intent for us;
- with 7/337 pages indexed, more near-duplicate URLs would dilute crawl priority (doorway risk).
Trigger to split: a reverse query (e.g. "doha to riyadh taxi") shows ≥ 50 impressions/28 days on the pair page in GSC.

## Not built (and why)
| Candidate | Reason |
|---|---|
| Riyadh to Sharjah | Autocomplete dominated by flights; handled as Dubai extension on UAE hub |
| Al Khobar to Dubai / Dubai to Al Khobar | Same intent as dammam-to-dubai (which names Al Khobar) |
| Jubail / Dhahran / Al Ahsa to Manama | Covered by dammam-to-bahrain table and text |
| Jeddah to Dubai | ~1,900 km+, flight intent; not a credible private-car product |
| Riyadh to Muscat (Oman) | Autocomplete shows demand ("جمس من الرياض الى عمان"); needs owner confirmation of partner coverage via the Empty Quarter crossing first |
| Riyadh/Tabuk to Amman, Aqaba | Being built in a parallel session (Jordan cluster) |
| Vehicle × route pages (e.g. "Riyadh to Dubai GMC") | No autocomplete demand; vehicle intent covered by sections/FAQs + existing `/fleet/gmc-yukon-with-driver/` and `/fleet/hyundai-staria-with-driver/` |
| `/vehicles/chevrolet-suburban/`, `/vehicles/luxury-suv/` | Owner has not confirmed specs/photos; SEO-RULES forbid thin vehicle pages |

## Canonical / hreflang
Unchanged mechanism: each EN and AR URL is self-canonical, reciprocal hreflang + x-default (EN), included in `sitemaps/routes-*.xml` or `pages-*.xml`, and in `/llms.txt`. Verified by `scripts/indexability-audit.mjs` (424 URLs, all buckets 0).
