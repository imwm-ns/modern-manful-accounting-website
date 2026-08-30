"use client";

import { GoogleTagManager } from "@next/third-parties/google";
import { analytics } from "@/config/site";

/** Renders the GTM container only when NEXT_PUBLIC_GTM_ID is set. */
export function Analytics() {
  if (!analytics.gtmId) return null;
  return <GoogleTagManager gtmId={analytics.gtmId} />;
}
