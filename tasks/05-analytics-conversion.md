# Task 05 — Analytics + conversion tracking

**Goal:** wire GA4 + Google Ads conversion tracking via GTM, gated behind env vars
(no-op until the owner supplies IDs). Track the three conversion actions the site
is built around: `generate_lead`, `click_phone`, `click_line` (+ `click_email`).

## Already in place
- `src/config/site.ts` → `analytics` object reads `NEXT_PUBLIC_GTM_ID`,
  `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_GOOGLE_ADS_ID`,
  `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`.
- `.env.example` lists all of them (empty).
- `src/types/global.d.ts` → `Window.dataLayer?: Array<Record<string, unknown>>`.
- `LeadForm.tsx` already does `window.dataLayer?.push({ event: "generate_lead" })`
  on success — route this through the new helper instead.
- Markers already in the DOM: `data-analytics="click_phone"` and
  `data-analytics="click_line"` on the phone/LINE links in `Hero`, `LeadCta`,
  `MobileCtaBar`, (and to-be-added `ContactDetails`).

## Step 1 — dep
```
bun add @next/third-parties
```

## Step 2 — `src/components/analytics/Analytics.tsx` (client)
```
"use client";
import { GoogleTagManager } from "@next/third-parties/google";
import { analytics } from "@/config/site";
export function Analytics() {
  if (!analytics.gtmId) return null;
  return <GoogleTagManager gtmId={analytics.gtmId} />;
}
```
Render it once in `src/app/[locale]/layout.tsx` inside `<body>` (after
`NextIntlClientProvider`, before `</body>`). `@next/third-parties` loads GTM
`afterInteractive` — no render-blocking, safe for Lighthouse.

## Step 3 — `src/lib/analytics.ts`
```
type ConversionEvent = "generate_lead" | "click_phone" | "click_line" | "click_email";
export function track(event: ConversionEvent, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}
```
- Update `LeadForm.tsx`: replace the inline `dataLayer.push` with `track("generate_lead")`.

## Step 4 — `src/components/analytics/AnalyticsDelegate.tsx` (client)
Delegated click listener so we don't wrap every link:
```
"use client";
import { useEffect } from "react";
import { track } from "@/lib/analytics";
export function AnalyticsDelegate() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-analytics]");
      const name = el?.dataset.analytics;
      if (name === "click_phone" || name === "click_line" || name === "click_email")
        track(name);
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
```
Render alongside `<Analytics/>` in the layout. Keep it even when `gtmId` is unset —
`track()` just fills `window.dataLayer` harmlessly (GTM Preview / debugging still work).

## Step 5 — add `click_email` markers
Add `data-analytics="click_email"` to every `mailto:` link (footer, contact page).

## Step 6 — `docs/analytics-setup.md`
Written for the owner. Document, step by step, what to create in GTM once they have
a container:
- **Variables:** GA4 Config (`NEXT_PUBLIC_GA4_ID`), Google Ads Conversion ID
  (`NEXT_PUBLIC_GOOGLE_ADS_ID`), Conversion Label (`…_CONVERSION_LABEL`).
- **Triggers:** Custom Event = `generate_lead`; Custom Event = `click_phone`;
  Custom Event = `click_line`; Custom Event = `click_email`.
- **Tags:**
  1. GA4 Configuration tag — All Pages.
  2. GA4 Event tag `generate_lead` — on the `generate_lead` trigger.
  3. GA4 Event tags for the click events.
  4. Google Ads Conversion Linker — All Pages.
  5. Google Ads Conversion Tracking tag — on `generate_lead` (primary conversion),
     value optional.
  6. (optional) separate Ads conversions for `click_phone` / `click_line`.
- **Vercel env vars** to set (Production + Preview): the four `NEXT_PUBLIC_*` IDs.
- How to verify: GTM Preview + GA4 DebugView; submit the form, click the phone/LINE
  buttons, confirm each event fires once.

## Step 7 — Consent note
No consent-mode / CMP in v1 (Thai SME site, owner's call). Add a one-line TODO in
`docs/analytics-setup.md` that if they target EU traffic they need Google Consent
Mode v2 before running Ads there.

## Tests (`bun test`)
- `src/lib/analytics.test.ts` — `track("click_phone", {x:1})` pushes
  `{ event: "click_phone", x: 1 }` onto `window.dataLayer`; no throw when
  `window` shimmed absent (call in a `try` or guard-test).
- `src/components/analytics/Analytics.test.tsx` — renders `null` when
  `NEXT_PUBLIC_GTM_ID` unset (default in test env); (optionally) renders the GTM
  script when the env var is set via `process.env` mutation + module re-import.
- `src/components/analytics/AnalyticsDelegate.test.tsx` — render it, dispatch a
  click on an element with `data-analytics="click_line"`, assert `dataLayer` got
  the event.

## Definition of done
- `bun run build` green; **no GTM/GA network calls when env vars are unset**
  (verify: `curl` the built HTML, no `googletagmanager.com` script tag).
- `bun test` green.
- With a dummy `NEXT_PUBLIC_GTM_ID=GTM-TEST` in `.env.local`, `bun run dev` →
  the GTM snippet appears and `window.dataLayer` receives events on
  form submit / phone click / LINE click.
- `docs/analytics-setup.md` committed.
