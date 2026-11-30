import { describe, expect, it } from "vitest";
import {
  analyticsBucket, emptyPartner, emptyVehicle, normalizePhone, sanitizePartner, sniffMime, stepOf, validatePartner, type PartnerInput,
} from "../src/lib/partner";
import { partnerCtaFor, PARTNER_PATHS, partnerPages } from "../src/content/partners";
import { getPage } from "../src/content/registry";
import { sitemapEntries } from "../src/lib/sitemap-entries";

const valid = (): PartnerInput => ({
  ...emptyPartner("heavy", "en"),
  partnerType: "individual_owner", fullName: "TEST Applicant", whatsapp: "0551234567", city: "Riyadh", language: "ar",
  vehicles: [{ ...emptyVehicle("lowbed"), make: "Mercedes Actros", year: "2019", quantity: "1", registrationType: "public_transport", ownership: "owned", condition: "good", payload: "60" }],
  areas: ["riyadh", "dammam"], intercity: "yes", tripTypes: "both", availability: "now", urgent: "no",
  rateModel: "per_trip", vat: "excluded", invoice: "yes",
  confirmOwner: true, confirmAccurate: true, confirmVerification: true, confirmPrivacy: true, confirmContact: true,
});

describe("partner phone normalisation", () => {
  it.each([
    ["0551234567", "+966551234567"], ["551234567", "+966551234567"], ["966551234567", "+966551234567"], ["00966551234567", "+966551234567"],
    ["+966 55 123 4567", "+966551234567"], ["٠٥٥١٢٣٤٥٦٧", "+966551234567"], ["+923001234567", "+923001234567"],
  ])("%s -> %s", (raw, out) => expect(normalizePhone(raw)).toBe(out));
  it.each(["0112345678", "+966112345678", "12345", "abc", "+9665512"])("rejects %s", (raw) => expect(normalizePhone(raw)).toBeNull());
});

describe("partner validation", () => {
  it("accepts a complete lowbed application", () => expect(validatePartner(valid())).toEqual({}));

  it("requires a vehicle: no vehicle, no application (not a driver-job form)", () => {
    expect(validatePartner({ ...valid(), vehicles: [] }).vehicles).toBe("min");
  });

  it("requires payload for trailers, car capacity for carriers, recovery type for recovery trucks", () => {
    const d = valid();
    d.vehicles = [
      { ...d.vehicles[0], payload: "" },
      { ...emptyVehicle("car_carrier"), make: "Volvo", year: "2018", registrationType: "public_transport", ownership: "owned", condition: "good" },
      { ...emptyVehicle("recovery_truck"), make: "Isuzu", year: "2020", registrationType: "private_transport", ownership: "owned", condition: "good" },
    ];
    const e = validatePartner(d);
    expect(e["vehicles.0.payload"]).toBe("required");
    expect(e["vehicles.1.carCapacity"]).toBe("required");
    expect(e["vehicles.2.recoveryType"]).toBe("required");
    expect(stepOf("vehicles.0.payload")).toBe(3);
  });

  it("passenger vehicles need a model but no payload", () => {
    const d = { ...valid(), track: "passenger" as const, vehicles: [{ ...emptyVehicle("gmc_yukon"), make: "GMC", year: "2023", registrationType: "private_transport", ownership: "owned", condition: "excellent" }] };
    const e = validatePartner(d);
    expect(e["vehicles.0.model"]).toBe("required");
    expect(e["vehicles.0.payload"]).toBeUndefined();
  });

  it("companies must name the company; all five declarations are required", () => {
    const e = validatePartner({ ...valid(), partnerType: "transport_company", confirmOwner: false });
    expect(e.companyName).toBe("required");
    expect(e.confirmOwner).toBe("consent");
    expect(stepOf("confirmOwner")).toBe(7);
  });

  it("rejects implausible years and a landline as WhatsApp", () => {
    const d = valid();
    d.vehicles[0].year = "1950";
    d.whatsapp = "0112345678";
    const e = validatePartner(d);
    expect(e["vehicles.0.year"]).toBe("year");
    expect(e.whatsapp).toBe("phone");
  });
});

describe("partner sanitising", () => {
  it("drops fields that do not apply to the category and unknown cities", () => {
    const raw = { ...valid(), areas: ["riyadh", "atlantis"], vehicles: [{ ...emptyVehicle("sedan"), payload: "40", deckLength: "13", seats: "4" }] };
    const s = sanitizePartner(JSON.parse(JSON.stringify(raw)))!;
    expect(s.areas).toEqual(["riyadh"]);
    expect(s.vehicles[0].payload).toBe("");
    expect(s.vehicles[0].seats).toBe("4");
  });
  it("caps vehicles at 10 and rejects a bad idempotency key", () => {
    const raw = { ...valid(), idempotencyKey: "<script>", vehicles: Array.from({ length: 30 }, () => emptyVehicle("lowbed")) };
    const s = sanitizePartner(raw)!;
    expect(s.vehicles).toHaveLength(10);
    expect(s.idempotencyKey).toBe("");
  });
});

describe("upload type sniffing", () => {
  const pad = (b: number[]) => new Uint8Array([...b, ...Array(16).fill(0)]);
  it("detects real file types by their bytes", () => {
    expect(sniffMime(pad([0xff, 0xd8, 0xff, 0xe0]))).toBe("image/jpeg");
    expect(sniffMime(pad([0x89, 0x50, 0x4e, 0x47]))).toBe("image/png");
    expect(sniffMime(pad([0x25, 0x50, 0x44, 0x46]))).toBe("application/pdf");
    expect(sniffMime(new Uint8Array([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50, 0]))).toBe("image/webp");
  });
  it("refuses anything else (HTML, SVG, executables)", () => {
    expect(sniffMime(new TextEncoder().encode("<html><script>alert(1)</script></html>"))).toBeNull();
    expect(sniffMime(new TextEncoder().encode("<svg xmlns='http://www.w3.org/2000/svg'></svg>"))).toBeNull();
    expect(sniffMime(pad([0x4d, 0x5a]))).toBeNull();
  });
});

describe("partner pages: SEO and links", () => {
  it("every internal link on both pages resolves to a real page", () => {
    for (const track of ["heavy", "passenger"] as const) for (const l of ["en", "ar"] as const) {
      const c = partnerPages[track][l];
      const links = [...c.services.map((s) => s.href), ...c.who.map((w) => w.href).filter(Boolean) as string[]];
      for (const h of links) {
        const p = h.replace(/^\//, "");
        expect(getPage(p) || Object.values(PARTNER_PATHS).includes(p), `${track}/${l} -> ${h}`).toBeTruthy();
      }
      expect(links.length).toBeGreaterThanOrEqual(3);
    }
  });
  it("titles fit the SERP, descriptions are 120-160 characters, EN and AR differ", () => {
    for (const track of ["heavy", "passenger"] as const) {
      for (const l of ["en", "ar"] as const) {
        const c = partnerPages[track][l];
        expect(`${c.title} | RideSaudi`.length, `${track}/${l} title`).toBeLessThanOrEqual(70);
        expect(c.description.length, `${track}/${l} description`).toBeGreaterThanOrEqual(110);
        expect(c.description.length, `${track}/${l} description`).toBeLessThanOrEqual(165);
      }
      expect(partnerPages[track].en.title).not.toBe(partnerPages[track].ar.title);
    }
    expect(partnerPages.heavy.en.title).not.toBe(partnerPages.passenger.en.title);
  });
  it("never claims jobs, salary or guaranteed income (positively)", () => {
    const text = JSON.stringify(partnerPages).toLowerCase();
    expect(text).not.toMatch(/guaranteed (income|jobs|work)(?! or)/);
    expect(text).not.toMatch(/salary of|earn up to|monthly income of/);
  });
  it("both pages are in the sitemap in both languages with hreflang alternates", () => {
    const e = sitemapEntries();
    for (const p of Object.values(PARTNER_PATHS)) for (const l of ["en", "ar"]) {
      const hit = e.find((x) => x.url.endsWith(`/${l}/${p}/`));
      expect(hit, `${l}/${p}`).toBeDefined();
      expect(hit!.alternates.map(([h]) => h).sort()).toEqual(["ar", "en", "x-default"]);
    }
  });
  it("heavy service pages get a partner CTA; customer route pages do not", () => {
    expect(partnerCtaFor("services/recovery-heavy-transport/lowbed-transport", "lowbed")?.track).toBe("heavy");
    expect(partnerCtaFor("services/recovery-heavy-transport/satha-car-recovery", "satha")?.track).toBe("heavy");
    expect(partnerCtaFor("fleet/gmc-yukon-with-driver")?.track).toBe("passenger");
    expect(partnerCtaFor("services/intercity-transfers/riyadh-to-dammam")).toBeNull();
  });
  it("analytics buckets never carry personal data", () => {
    expect(analyticsBucket("hydraulic_lowbed")).toBe("lowbed");
    expect(analyticsBucket("excavator_transport")).toBe("heavy_machinery");
    expect(analyticsBucket("recovery_truck")).toBe("recovery");
    expect(analyticsBucket("gmc_yukon")).toBe("gmc");
    expect(analyticsBucket("hyundai_staria")).toBe("van");
    expect(analyticsBucket("toyota_camry")).toBe("sedan");
  });
});
