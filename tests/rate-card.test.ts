import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { findRate, marginFor, priceTrip, RATE_CARD, ROUND_TRIP_MARKUP_SAR, suggestForInquiry } from "@/server/pricing/rate-card";

const rate = (id: string) => RATE_CARD.find((r) => r.id === id)!;

describe("internal rate card", () => {
  it("applies the owner's selling prices (vendor + 400 per round trip, one way = half)", () => {
    const expected: Record<string, [number, number, number]> = {
      "neom-aqaba": [1400, 1800, 900],
      "tabuk-aqaba": [1400, 1800, 900],
      "duba-aqaba": [2000, 2400, 1200],
      "umluj-aqaba": [2400, 2800, 1400],
    };
    for (const [id, [vendor, rt, ow]] of Object.entries(expected)) {
      expect(rate(id).vendorRoundTripSar).toBe(vendor);
      expect(priceTrip(rate(id), "round_trip").sellingSar).toBe(rt);
      expect(priceTrip(rate(id), "one_way").sellingSar).toBe(ow);
      expect(priceTrip(rate(id), "round_trip").marginSar).toBe(ROUND_TRIP_MARKUP_SAR);
      expect(priceTrip(rate(id), "one_way").vendorCostSar).toBe(vendor / 2);
    }
  });

  it("matches either direction and free-text pickups in English and Arabic", () => {
    expect(findRate("Tabuk airport", "Aqaba, Jordan")?.id).toBe("tabuk-aqaba");
    expect(findRate("Movenpick Aqaba", "Tabuk")?.id).toBe("tabuk-aqaba");
    expect(findRate("مطار العقبة", "تبوك")?.id).toBe("tabuk-aqaba");
    expect(findRate("Aqaba Airport, Jordan", "Sharma Palace, NEOM")?.id).toBe("neom-aqaba");
    expect(findRate("Oxagon", "Aqaba")?.id).toBe("neom-aqaba");
    expect(findRate("ضباء", "العقبة")?.id).toBe("duba-aqaba");
    expect(findRate("Aqaba", "Umluj")?.id).toBe("umluj-aqaba");
    expect(findRate("العقبة", "أملج")?.id).toBe("umluj-aqaba");
  });

  it("gives the owner's table in BOTH directions with the right vendor cost and margin (pre-deploy audit)", () => {
    // [from, to, one-way selling, round-trip selling, vendor one way, vendor round trip]
    const table: [string, string, number, number, number, number][] = [
      ["NEOM", "Aqaba", 900, 1800, 700, 1400],
      ["Tabuk", "Aqaba", 900, 1800, 700, 1400],
      ["Duba", "Aqaba", 1200, 2400, 1000, 2000],
      ["Umluj", "Aqaba", 1400, 2800, 1200, 2400],
    ];
    for (const [a, b, ow, rt, vow, vrt] of table)
      for (const [p, d] of [[a, b], [b, a]]) {
        const o = suggestForInquiry({ pickup: p, dropoff: d, tripType: "one_way" })!;
        const r = suggestForInquiry({ pickup: p, dropoff: d, tripType: "round_trip" })!;
        expect([o.sellingSar, o.vendorCostSar, o.marginSar], `${p}->${d} one way`).toEqual([ow, vow, ow - vow]);
        expect([r.sellingSar, r.vendorCostSar, r.marginSar], `${p}->${d} round trip`).toEqual([rt, vrt, 400]);
      }
  });

  it("does not confuse Duba with Dubai, or price routes that are not on the card", () => {
    expect(findRate("Dubai, UAE", "Aqaba")).toBeNull();
    expect(findRate("Riyadh", "Amman")).toBeNull();
    expect(findRate("Haql", "Aqaba")).toBeNull();
    expect(findRate("Tabuk", "Amman")).toBeNull();
    expect(suggestForInquiry({ pickup: "Tabuk", dropoff: "Aqaba", tripType: "multi_stop" })).toBeNull();
  });

  it("uses the inquiry's trip type and flags quotes below vendor cost", () => {
    const q = suggestForInquiry({ pickup: "Duba", dropoff: "Aqaba", tripType: "round_trip" })!;
    expect(q.sellingSar).toBe(2400);
    expect(marginFor(2400, q)).toMatchObject({ marginSar: 400, belowCost: false });
    expect(marginFor(1900, q).belowCost).toBe(true);
  });
});

/** Confidentiality: vendor rates must never reach the browser or a public route. */
const IMPORT_RE = /(from|import\()\s*["'][^"']*pricing\/rate-card["']/;
describe("rate card stays server-side", () => {
  const walk = (dir: string): string[] =>
    readdirSync(dir).flatMap((f) => {
      const p = join(dir, f);
      return statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) ? [p] : [];
    });
  const files = walk(join(__dirname, "..", "src"));

  it("is imported only by the authenticated admin area", () => {
    const importers = files.filter((f) => IMPORT_RE.test(readFileSync(f, "utf8")) && !f.includes(join("server", "pricing")));
    expect(importers.length).toBeGreaterThan(0);
    for (const f of importers) expect(f, f).toMatch(/[\\/]app[\\/]admin[\\/]/);
  });

  it("is never imported by a client component", () => {
    for (const f of files) {
      const src = readFileSync(f, "utf8");
      if (/^\s*["']use client["']/.test(src)) expect(src, f).not.toMatch(IMPORT_RE);
    }
  });

  it("is marked server-only", () => {
    expect(readFileSync(join(__dirname, "..", "src", "server", "pricing", "rate-card.ts"), "utf8")).toMatch(/^import "server-only";/);
  });
});
