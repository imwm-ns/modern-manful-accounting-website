"use client";

import { useEffect } from "react";
import { track, type ConversionEvent } from "@/lib/analytics";

const TRACKED = new Set<ConversionEvent>([
  "click_phone",
  "click_line",
  "click_email",
]);

/**
 * Delegated click listener — fires a conversion event for any clicked element
 * carrying `data-analytics="click_phone|click_line|click_email"`. Avoids wrapping
 * every link. `generate_lead` is fired directly by the lead form.
 */
export function AnalyticsDelegate() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const el = target?.closest<HTMLElement>("[data-analytics]");
      const name = el?.dataset.analytics as ConversionEvent | undefined;
      if (name && TRACKED.has(name)) track(name);
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
