# Task 01 — Services hub + 7 detail pages

**Goal:** `/services` (hub listing all 7) and `/services/[slug]` (a conversion
landing page per service, keyword-targeted for Google Ads).

**Why:** service detail pages are the primary paid-search landing destinations.
Each must message-match an ad group, prove trust fast, and end in the lead form.

## Prerequisites already in place

- `src/config/services.ts` — `serviceSlugs` (7), `serviceIcons` (IconName map).
- `messages/th.json` → `services.hub` + `services.detail.<slug>` (see README for keys).
- `src/components/sections/ServiceHero.tsx` — reads `services.detail.<slug>`
  (`title`, `intro`) + renders `Breadcrumbs`, brand icon, dual CTA. **Done.**
- `src/components/sections/IncludedList.tsx` — reads `services.detail.<slug>.included`
  (`string[]`) + `includedTitle`. **Done.**
- `src/lib/structured-data.ts` → `serviceSchema`, `faqPageSchema`, `breadcrumbSchema`.
- `Faq` component takes a `namespace` prop.

## Step 1 — mirror the English copy

`messages/en.json` currently lacks `services.hub` and `services.detail`. Add them,
mirroring the th structure exactly (same keys, same array lengths). Translate the
Thai copy already in `messages/th.json`. Keep `included` at 5 items, `faq.items` at 3.

`services.hub` keys: `metaTitle`, `metaDescription`, `eyebrow`, `title`, `description`.
`services.detail.<slug>` keys: `metaTitle`, `metaDescription`, `title`, `intro`,
`includedTitle`, `included` (string[5]), `faq` {`eyebrow`, `title`, `items` [{question,answer} ×3]}.

Slugs: `company-registration`, `monthly-bookkeeping`, `tax-filing`,
`financial-statements`, `payroll-social-security`, `audit-coordination`,
`accounting-system-setup`.

## Step 2 — `/services` hub page

File: `src/app/[locale]/services/page.tsx` (Server Component).

```
export async function generateMetadata({ params }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services.hub" });
  return buildMetadata({ locale, path: "/services", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function ServicesPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  // render:
  //  - <Section tone="white"> hero: SectionHeading(eyebrow/title/description from services.hub)
  //  - reuse the card grid markup from src/components/sections/ServicesGrid.tsx
  //    BUT link cards to `/services/${slug}` and drop the "viewAll" footer.
  //    Consider extracting the card grid into a shared <ServiceCardGrid/> that both
  //    ServicesGrid (home) and this page use — DRY, one place for card styling.
  //  - <LeadCta/> at the bottom
  //  - <JsonLd data={[ breadcrumbSchema(locale, [{name: nav.home, path:"/"}, {name: nav.services, path:"/services"}]),
  //                    itemListSchema (see below) ]} />
}
```

Add an `itemListSchema(locale, items: {name, path}[])` helper to
`src/lib/structured-data.ts` → `{ "@type": "ItemList", itemListElement: [{ "@type":"ListItem", position, url, name }] }`.

Breadcrumb names come from `messages` `nav.*`.

## Step 3 — `/services/[slug]` detail page

File: `src/app/[locale]/services/[slug]/page.tsx`.

```
import { serviceSlugs, type ServiceSlug } from "@/config/services";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!serviceSlugs.includes(slug)) return {};
  const t = await getTranslations({ locale, namespace: `services.detail.${slug}` });
  return buildMetadata({ locale, path: `/services/${slug}`, title: t("metaTitle"), description: t("metaDescription") });
}

export default async function ServiceDetailPage({ params }) {
  const { locale, slug } = await params;
  if (!serviceSlugs.includes(slug as ServiceSlug)) notFound();
  setRequestLocale(locale);

  const s = await getTranslations({ locale, namespace: `services.detail.${slug}` });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const crumbs = [
    { name: nav("home"), path: "/" },
    { name: nav("services"), path: "/services" },
    { name: s("title"), path: `/services/${slug}` },
  ];
  const faqItems = s.raw("faq.items") as {question:string;answer:string}[];

  return (
    <>
      <ServiceHero slug={slug} crumbs={crumbs} />
      <IncludedList slug={slug} />
      <Process />                {/* generic 4-step, reads home.process — fine to reuse */}
      <Faq namespace={`services.detail.${slug}.faq`} />
      <LeadCta />
      <JsonLd data={[
        breadcrumbSchema(locale, crumbs),
        serviceSchema(locale, { name: s("title"), description: s("intro"), path: `/services/${slug}` }),
        faqPageSchema(faqItems),
      ]} />
    </>
  );
}
```

**Gotcha:** `Faq` currently hardcodes `t.raw("items")` relative to its namespace, so
passing `namespace={"services.detail.<slug>.faq"}` works. Verify `useFaqItems` /
`Faq` both accept the nested namespace (they do — it's just a string).

**Gotcha:** `ServiceHero` uses `useTranslations` (client-safe hook) inside a Server
Component — that's the established pattern here (see `Hero.tsx`). OK.

## Step 4 — nav + sitemap

- `src/app/sitemap.ts` already enumerates `/services` + `/services/<slug>` via
  `serviceSlugs`. No change needed — confirm.
- `SiteHeader.tsx` already links `/services`. `SiteFooter.tsx` already lists each
  `/services/<slug>`. Confirm they resolve (no 404) after this task.

## Step 5 — tests (`bun test`)

- `src/app/[locale]/services/[slug]/page.test.tsx` — hard to test RSC directly;
  instead test the **pieces**:
  - `src/components/sections/ServiceHero.test.tsx` — `renderWithIntl(<ServiceHero slug="tax-filing" crumbs={[...]} />)`
    → asserts `services.detail.tax-filing.title` text present, breadcrumb nav present,
    a `tel:` link present.
  - `src/components/sections/IncludedList.test.tsx` — renders 5 `<li>` from
    `services.detail.<slug>.included`.
- `src/config/services.test.ts` — `serviceSlugs.length === 7`, every slug has an
  entry in `serviceIcons`.
- `src/lib/structured-data.test.ts` — extend: `itemListSchema` numbers positions
  from 1; `serviceSchema` already covered.
- Add a check that **every** `services.detail.<slug>` block exists in BOTH
  `messages/th.json` and `messages/en.json` with matching `included` length — a
  simple `src/messages.test.ts` that imports both JSON files and diffs key paths.
  This catches locale drift for all future tasks too.

## Definition of done

- `bun run build` shows `/th/services`, `/en/services`, and 7×2 `/services/<slug>`
  routes as `● (SSG)`.
- `bun test` green.
- `curl` a built service page → one `<h1>` (the service title), canonical
  `/services/<slug>` (th) or `/en/services/<slug>`, `Service` + `FAQPage` +
  `BreadcrumbList` JSON-LD blocks present.
- Google Rich Results Test (manual, paste built HTML) → all three types valid.
