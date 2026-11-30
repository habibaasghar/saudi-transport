import "server-only";

/**
 * INTERNAL RATE CARD: supplier (vendor) cost and RideSaudi selling price per route. CONFIDENTIAL.
 *
 * - Server-only: never import from src/components, src/app/[locale] or any "use client" file, never return it from a public
 *   API. It is read only by the authenticated CRM (src/app/admin) to suggest a quotation amount. tests/rate-card.test.ts
 *   fails if a public file imports this module.
 * - Public pages stay quotation-based: no price from this file is published until the owner approves it (SEO-RULES §3).
 * - Edit prices HERE ONLY. English and Arabic CRM views, one-way and round-trip, both directions all read this one table.
 *
 * Source: owner, 30 Nov 2026 (vendor round-trip rates; RideSaudi adds 400 SAR per round trip; one way = half of the
 * round-trip selling price, "subject to supplier confirmation"). Vehicle class, VAT, border fees, waiting time and what
 * the vendor's "round trip" includes are NOT confirmed: see docs/jordan-supplier-verification.md.
 */

export const RATE_CARD_VERSION = "2026-11-30";

/** Owner rule: markup added to every vendor round-trip price. */
export const ROUND_TRIP_MARKUP_SAR = 400;

export type RateStatus = "pending_supplier_confirmation" | "confirmed";

export type RouteRate = {
  id: string;
  /** Human label for the CRM, written A ⇄ B (rates apply in both directions). */
  label: string;
  /** Lower-case aliases (English, Arabic, common spellings) that identify each end of the route in free-text pickups. */
  ends: [string[], string[]];
  vendorRoundTripSar: number;
  status: RateStatus;
  /** Expected crossing; the vendor has not confirmed it. */
  crossing: string;
  note?: string;
};

const AQABA = ["aqaba", "العقبة", "العقبه", "king hussein international", "king hussein airport", "aqj"];

export const RATE_CARD: RouteRate[] = [
  {
    id: "neom-aqaba",
    label: "NEOM ⇄ Aqaba",
    ends: [["neom", "نيوم", "sharma", "شرما", "gayal", "قيال", "magna", "مقنا", "oxagon", "أوكساجون", "اوكساجون", "neom bay", "خليج نيوم"], AQABA],
    vendorRoundTripSar: 1400,
    status: "pending_supplier_confirmation",
    crossing: "Al-Durra (Haql side)",
    note: "NEOM is a large area: confirm with the vendor which NEOM sites this rate covers before quoting.",
  },
  {
    id: "tabuk-aqaba",
    label: "Tabuk ⇄ Aqaba",
    ends: [["tabuk", "تبوك", "tuu"], AQABA],
    vendorRoundTripSar: 1400,
    status: "pending_supplier_confirmation",
    crossing: "Al-Durra or Al-Mudawwara (vendor to confirm)",
  },
  {
    id: "duba-aqaba",
    label: "Duba ⇄ Aqaba",
    ends: [["duba", "ضباء", "ضبا"], AQABA],
    vendorRoundTripSar: 2000,
    status: "pending_supplier_confirmation",
    crossing: "Al-Durra (Haql side)",
  },
  {
    id: "umluj-aqaba",
    label: "Umluj ⇄ Aqaba",
    ends: [["umluj", "umlej", "amlaj", "أملج", "املج"], AQABA],
    vendorRoundTripSar: 2400,
    status: "pending_supplier_confirmation",
    crossing: "Al-Durra (Haql side)",
  },
];

export type TripKind = "one_way" | "round_trip";

export type RateQuote = {
  rate: RouteRate;
  tripType: TripKind;
  vendorCostSar: number;
  sellingSar: number;
  marginSar: number;
  /** Margin as a share of the selling price, 0..1. */
  marginPct: number;
};

const norm = (s: string) => s.toLowerCase().normalize("NFKC").replace(/[ً-ْ]/g, ""); // drop Arabic diacritics

/** Whole-word match, so "Duba" never matches "Dubai" and "Aqaba" is found inside "Aqaba, Jordan". */
function mentions(text: string, alias: string): boolean {
  const esc = norm(alias).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?<![\\p{L}\\p{N}])${esc}(?![\\p{L}\\p{N}])`, "u").test(text);
}

/** Finds the rate for a pickup and drop-off in either direction; null when the route is not on the card. */
export function findRate(pickup: string, dropoff: string): RouteRate | null {
  const a = norm(pickup);
  const b = norm(dropoff);
  const hit = (t: string, aliases: string[]) => aliases.some((x) => mentions(t, x));
  return RATE_CARD.find((r) => (hit(a, r.ends[0]) && hit(b, r.ends[1])) || (hit(a, r.ends[1]) && hit(b, r.ends[0]))) ?? null;
}

/**
 * Prices for one trip. Round trip: vendor rate + markup. One way: half of each (owner rule, pending supplier confirmation).
 * Amounts are whole riyals; an odd round-trip figure rounds the one-way share up for the selling price, down for cost.
 */
export function priceTrip(rate: RouteRate, tripType: TripKind): RateQuote {
  const sellRt = rate.vendorRoundTripSar + ROUND_TRIP_MARKUP_SAR;
  const vendorCostSar = tripType === "round_trip" ? rate.vendorRoundTripSar : Math.floor(rate.vendorRoundTripSar / 2);
  const sellingSar = tripType === "round_trip" ? sellRt : Math.ceil(sellRt / 2);
  const marginSar = sellingSar - vendorCostSar;
  return { rate, tripType, vendorCostSar, sellingSar, marginSar, marginPct: sellingSar ? marginSar / sellingSar : 0 };
}

/** CRM helper: the rate-card suggestion for an inquiry, or null. Multi-stop trips are priced by hand. */
export function suggestForInquiry(i: { pickup: string; dropoff: string; tripType: string }): RateQuote | null {
  if (i.tripType !== "one_way" && i.tripType !== "round_trip") return null;
  const rate = findRate(i.pickup, i.dropoff);
  return rate ? priceTrip(rate, i.tripType) : null;
}

/** Margin of an amount actually quoted by staff against the vendor cost for the same trip. */
export function marginFor(amountSar: number, q: RateQuote) {
  const marginSar = Math.round((amountSar - q.vendorCostSar) * 100) / 100;
  return { marginSar, marginPct: amountSar > 0 ? marginSar / amountSar : 0, belowCost: marginSar < 0 };
}
