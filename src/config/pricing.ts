import type { Locale } from "@/i18n/routing";

/**
 * Pricing packages. MOCK figures — owner to confirm real prices.
 * Copy (name, tagline, feature list) lives in messages/*.json under `pricing.plans.<id>`.
 */
export const pricingPlanIds = ["starter", "business", "complete"] as const;
export type PricingPlanId = (typeof pricingPlanIds)[number];

/** Monthly price in THB (mock). */
export const pricingMonthly: Record<PricingPlanId, number> = {
  starter: 1500,
  business: 3500,
  complete: 6500,
};

export const pricingHighlighted: PricingPlanId = "business";

export function formatThb(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "th" ? "th-TH" : "en-US", {
    style: "currency",
    currency: "THB",
    maximumFractionDigits: 0,
  }).format(amount);
}
