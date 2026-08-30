import type { Locale } from "@/i18n/routing";

/**
 * Canonical origin for the site. Set NEXT_PUBLIC_SITE_URL in the environment
 * (e.g. https://manfu-accounting.vercel.app). Falls back to the current Vercel
 * deployment URL, then localhost.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const defaultOgLocale: Record<Locale, string> = {
  th: "th_TH",
  en: "en_US",
};

/** Analytics / conversion IDs — placeholders until the owner provides real ones. */
export const analytics = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID, // e.g. GTM-XXXXXXX
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID, // e.g. G-XXXXXXXXXX
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, // e.g. AW-XXXXXXXXXX
  googleAdsLeadLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL,
} as const;
