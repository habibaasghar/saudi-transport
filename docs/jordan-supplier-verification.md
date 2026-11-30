# Jordan routes: supplier verification checklist (2026-11-30)

Nothing below is answered from assumption. Every item is **PENDING** until the owner or the vendor confirms it in writing (WhatsApp is fine). Until then the pages say "confirmed in your quotation", and the CRM rate card shows "PENDING supplier confirmation".

## A. Per route (vendor's 4 routes)

| Question | NEOM ⇄ Aqaba | Tabuk ⇄ Aqaba | Duba ⇄ Aqaba | Umluj ⇄ Aqaba |
|---|---|---|---|---|
| Route currently operating? | PENDING | PENDING | PENDING | PENDING |
| Crossing used | PENDING (expected Al-Durra) | PENDING (Al-Durra or Al-Mudawwara) | PENDING (expected Al-Durra) | PENDING (expected Al-Durra) |
| Which NEOM sites the rate covers (Sharma, Gayal, Magna, Oxagon, NEOM Bay Airport…) | PENDING | — | — | — |
| Vehicle class the vendor price is for (sedan / SUV / GMC / Staria) | PENDING | PENDING | PENDING | PENDING |
| Price per vehicle or per person? | PENDING | PENDING | PENDING | PENDING |
| One way = half of round trip (owner's rule) — does the vendor agree? | PENDING | PENDING | PENDING | PENDING |

## B. Border and legal (applies to all Jordan routes)

1. Can the **same car** cross into Jordan? (Saudi-plated vehicle; which permits, e.g. a cross-border transport permit, and is Jordanian insurance bought at the border?) — PENDING
2. Can the **same driver** legally carry paying passengers on both sides? — PENDING
3. If not: are passengers **transferred to another vehicle** at the border? Who meets them on the other side, and where exactly (before or after passport control)? — PENDING
4. Who pays border fees, vehicle insurance and any exit/entry charges, and are they inside the price? — PENDING
5. Does the vendor need passenger passport details in advance? — PENDING

Evidence so far, from CRM history (not a confirmation): a completed, paid Aqaba → Tabuk SUV trip (1 Nov 2026, 1,000 SAR one way) and a confirmed Aqaba Airport → Sharma sedan trip (850 SAR). One customer asked to be dropped *at* the Saudi exit gate of the Al-Durra crossing, which suggests border drop-off arrangements are something customers accept.

## C. Round trip terms

6. Does "round trip" mean **same-day return** (vehicle waits) or **return on a later date** (two separate drives)? — PENDING
7. If same day: how long can the vehicle wait, and what does extra waiting cost? — PENDING
8. If the customer **changes the return date**: allowed? notice period? fee? — PENDING
9. If the outbound is one way and the return is booked later, is the one-way price still half? — PENDING

## D. Capacity and service

10. Passenger and luggage limits per vehicle class (only Staria is confirmed: 7 passengers, 10+ bags). — PENDING
11. Child seats available on these routes? — PENDING
12. Available days/hours; minimum notice before pickup. — PENDING
13. VAT: are the vendor rates including or excluding VAT? Are RideSaudi's selling prices VAT-inclusive? — PENDING
14. Payment to the vendor (advance, after the trip) and cancellation terms; do they match RideSaudi's 24-hour cancellation rule? — PENDING

## E. Routes without a vendor rate (quote manually)

Haql ⇄ Aqaba (3 leads), Tabuk ⇄ Amman (3 leads), Riyadh ⇄ Amman (4+ leads). Ask the vendor to price these next, starting with **Haql ⇄ Aqaba**, which has the most leads for the shortest drive.

## How to record answers

When an item is confirmed, the owner tells Claude in chat. Claude updates `src/server/pricing/rate-card.ts` (`status: "confirmed"` and the note) and, only where the owner approves publishing, the page wording.
