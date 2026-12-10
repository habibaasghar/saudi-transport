import { describe, expect, it } from "vitest";
import { pageGroup } from "../src/lib/analytics";

describe("pageGroup (GA4 page_group parameter)", () => {
  it.each([
    ["/en/services/intercity-transfers/madinah-to-alula/", "route"],
    ["/ar/services/intercity-transfers/riyadh-to-najran/", "route"],
    ["/en/services/intercity-transfers/riyadh-to-amman/", "cross_border"],
    ["/en/services/cross-border-transfers/qatar/", "cross_border"],
    ["/en/services/airport-transfers/jeddah-airport/", "airport"],
    ["/en/services/city-transport/jeddah/", "city"],
    ["/en/blog/how-far-is-alula-from-saudi-cities/", "guide"],
    ["/en/services/recovery-heavy-transport/flatbed-recovery/", "heavy"],
    ["/en/transport-partner-registration/", "partner"],
    ["/en/", "home"],
  ])("%s -> %s", (path, group) => expect(pageGroup(path)).toBe(group));
});
