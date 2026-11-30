# Jordan cluster — cannibalization and domain-overlap audit (2026-11-30)

## A. Inside RideSaudi

| New page | Closest existing page | Overlap of intent | Result |
|---|---|---|---|
| cross-border-transfers/jordan | cross-border-transfers (hub) | Hub = generic "Saudi to neighbouring country"; Jordan page = Jordan-specific | Distinct; hub now links to Jordan |
| tabuk-to-amman | riyadh-to-tabuk, madinah-to-tabuk, city-transport/tabuk | Different destination country | Distinct; Tabuk city page links in |
| tabuk-to-aqaba | neom-to-aqaba | Both end in Aqaba via Al-Durra | Separated by origin (Tabuk city vs NEOM sites / Haql) and by unique sections; similarity 0.27 |
| neom-to-aqaba | airport-transfers/tabuk-airport (mentions NEOM Bay Airport) | Airport page = arrivals in Saudi Arabia | Distinct |
| riyadh-to-amman | riyadh-to-tabuk | Same northbound start | riyadh-to-tabuk now points travellers bound for Jordan to riyadh-to-amman |

No two pages target the same primary keyword. Titles, descriptions, H1s and FAQs are unique (enforced by `validateRegistry()` at build).

## B. RideSaudi vs TaxiSaudiArabia (same owner)

**Overlap:** TSA already has ~16 Jordan route slugs and is where the current Jordan leads come from. RideSaudi's 4 corridor pages target the same corridors.

**Is that cannibalization?** Not in the harmful sense. Two different domains can both rank in one SERP; the owner then holds two of ten results. The real risks are (1) duplicate text, which Google filters, and (2) one domain looking like a doorway for the other. Both are controlled:

- **Text:** written from scratch; 2.3% shingle overlap with TSA's Jordan source files.
- **No cross-linking, no shared schema identity, no shared reviews** (existing sister-site rule).
- **Different intent focus:**
  - TSA: "taxi", one page per direction, price-led.
  - RideSaudi: "private car / by road / family / GMC", one planning page per corridor, enquiry-led, premium.
- **No canonicals between domains** and no removals. The brief asked not to do this without a strategy; the recommendation is not to do it at all.

**Recommended domain strategy (needs owner approval before any change on TSA):**
1. Keep TSA as the Jordan "taxi / per-direction" site, since it already converts. Do not remove or canonicalize anything.
2. RideSaudi takes the "private car, family, GMC/SUV, planning" angle with fewer, deeper pages (this stage).
3. Do not add the TSA route list to RideSaudi one-for-one. Add pages only where RideSaudi's GSC shows its own impressions.
4. Review in GSC after 8–12 weeks. If both sites show for the same query and RideSaudi sits far below TSA with no clicks, stop expanding that corridor on RideSaudi rather than duplicating.
