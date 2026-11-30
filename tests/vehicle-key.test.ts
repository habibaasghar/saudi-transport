import { describe, expect, it } from "vitest";
import { fleetCategories, otherVehicleValue, vehicleKey } from "@/content/fleet";

describe("vehicleKey (GA4 vehicle_selection parameter)", () => {
  it("maps the empty choice to 'any' and the other card to 'other'", () => {
    expect(vehicleKey("")).toBe("any");
    expect(vehicleKey(otherVehicleValue)).toBe("other");
  });
  it("maps every fleet card value to its stable key", () => {
    for (const v of fleetCategories) expect(vehicleKey(v.value)).toBe(v.key);
  });
  it("never passes free text through", () => {
    expect(vehicleKey("John's own car, +966 50 000 0000")).toBe("unknown");
  });
});
