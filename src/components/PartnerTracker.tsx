"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

/** partner_page_view: once per page load. Carries only which landing page it was. */
export function PartnerTracker({ track: t }: { track: string }) {
  useEffect(() => { track("partner_page_view", { track: t }); }, [t]);
  return null;
}

/** Hero CTAs: both scroll to the form; the second pre-selects "transport company". */
export function PartnerCtaButtons({ primary, secondary }: { primary: string; secondary: string }) {
  const go = (kind: "owner" | "company") => () => {
    window.dispatchEvent(new CustomEvent("partner-preset", { detail: kind }));
    track("partner_cta_click", { kind });
  };
  return (
    <div className="hero__actions">
      <a href="#apply" className="btn btn--primary btn--lg" onClick={go("owner")}>{primary}</a>
      <a href="#apply" className="btn btn--ghost btn--lg" onClick={go("company")}>{secondary}</a>
    </div>
  );
}
