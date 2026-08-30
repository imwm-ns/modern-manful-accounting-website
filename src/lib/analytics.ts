export type ConversionEvent =
  | "generate_lead"
  | "click_phone"
  | "click_line"
  | "click_email";

/**
 * Push a conversion event onto the GTM dataLayer. Safe to call with no GTM
 * container configured — it just fills `window.dataLayer` for debugging.
 */
export function track(
  event: ConversionEvent,
  params: Record<string, unknown> = {},
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
