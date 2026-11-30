# Jordan pricing: internal rate card (2026-11-30)

## What was built

| Piece | File | What it does |
|---|---|---|
| Rate card | `src/server/pricing/rate-card.ts` | The **only** place prices live. Vendor round-trip cost per route, `ROUND_TRIP_MARKUP_SAR = 400`, status per route, expected crossing, notes. `import "server-only"`, so the build fails if a client component imports it. |
| Matching | `findRate(pickup, dropoff)` | Matches free text in **either direction**, English and Arabic aliases (e.g. Aqaba/العقبة/King Hussein Airport, Umluj/أملج/Amlaj, Duba/ضباء). Whole-word matching, so "Dubai" never matches "Duba". |
| Pricing | `priceTrip(rate, "one_way" or "round_trip")` | Round trip = vendor + 400. One way = half the selling round trip; vendor cost one way = half the vendor round trip. Returns vendor cost, selling price, margin and margin %. |
| CRM panel | `src/app/admin/(app)/inquiries/[id]/page.tsx` | On an inquiry whose route is on the card: shows "Rate card (internal · confidential)" with vendor cost, selling price and margin for one way and round trip (the inquiry's own trip type in bold), the PENDING warning, the expected crossing and "never send vendor costs to customers". |
| Quote prefill | `forms.tsx` | The quotation amount is prefilled with the selling price for the inquiry's trip type. Staff can change it. |
| Margin record | `actions.ts` → `createQuotation()` in `src/server/services/crm.ts` | When a quote is saved on a rate-card route, the internal **activity log** stores rate id, version, trip type, vendor cost, suggested price, quoted price and margin. A quote below vendor cost is saved with a warning. Nothing is added to the quotation row, the PDF or the email, so customers never see it. |
| Tests | `tests/rate-card.test.ts` | Owner's prices, both directions, EN/AR aliases, Duba ≠ Dubai, trip types, below-cost flag; plus guards that only `src/app/admin/**` imports the module, that no `"use client"` file does, and that it stays `server-only`. |

## Current rates (SAR)

| Route | Vendor RT | Selling RT | Selling one way | Margin RT | Margin one way |
|---|---|---|---|---|---|
| NEOM ⇄ Aqaba | 1,400 | 1,800 | 900 | 400 | 200 |
| Tabuk ⇄ Aqaba | 1,400 | 1,800 | 900 | 400 | 200 |
| Duba ⇄ Aqaba | 2,000 | 2,400 | 1,200 | 400 | 200 |
| Umluj ⇄ Aqaba | 2,400 | 2,800 | 1,400 | 400 | 200 |

All four are `pending_supplier_confirmation`.

## Commercial observation (for the owner)

Past quotes on the same corridors were **higher** than the new one-way selling price: Aqaba → Tabuk SUV 1,000 SAR one way (completed and paid), Haql → Aqaba 1,000 SAR (quoted), and earlier enquiries quoted 1,800 SAR sedan / 2,150–2,200 SAR GMC/Tahoe. Before using 900 SAR one way for an SUV, confirm **which vehicle class the vendor's 1,400 is for**. If it is a sedan rate, SUV/GMC requests need their own vendor price.

## Confidentiality checks done

- No public page, `/llms.txt` or sitemap contains any of these amounts (checked all 14 Jordan URLs on the production build).
- No string from the rate card is in `.next/static` (browser bundles).
- `/api/enquiry` responses do not include prices (unchanged).
- The admin area is protected by `requireAdmin()` (Supabase session + active admin row) on every page and action.

## Not done (by design)

- No public prices: `src/content/prices.ts` (public "from" prices) is untouched, and all values stay `null` until the owner approves.
- No database migration: margins are kept in the activity log. If the owner wants margin reports per month, add a nullable `vendor_cost` column to `quotations` in a later migration (coordinate numbering with the partner branch's pending `0002`).

## How to change a price

Edit `vendorRoundTripSar` (or `ROUND_TRIP_MARKUP_SAR`) in `src/server/pricing/rate-card.ts`, bump `RATE_CARD_VERSION`, run `npx vitest run tests/rate-card.test.ts` (update the expected numbers), deploy. Both languages, both directions and both trip types follow automatically.
