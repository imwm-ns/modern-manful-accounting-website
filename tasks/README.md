# Implementation tasks — Manfu Accounting website

Phase-2 build backlog. Each `NN-*.md` is a self-contained task for a future agent.
Do them in order (later tasks assume earlier ones landed). All content is **mock**
until the owner supplies real copy + business data — see the "Prerequisite" in
`~/.claude/plans/typed-conjuring-zebra.md`.

## Approved scope (from `orch-add-feature`, Gate 1 accepted)

1. Services hub + 7 detail pages
2. Pricing + About pages
3. Contact page
4. Blog (MDX)
5. Analytics + conversion tracking
6. Sitemap / OG image / final review + Gate 2 commit

Testing: **full TDD incl. components** (`bun test` + Testing Library).

## Current state (updated 2026-08-30)

**Tasks 01–05 are implemented and green** (`bun run build` + `bun test` = 53 tests).
Task 06 is mostly done (default OG image, `icon.tsx`, sitemap += blog). Still open
in 06: `/code-review` + `security-reviewer` pass, and **Gate 2** (owner confirms the
commits — nothing is committed yet). Known wrinkle: the home `/` + `/en`
`og:image` resolves to `/th/opengraph-image?<hash>` (a 307 redirect) because a
layout-level `generateMetadata` can't override the segment's `opengraph-image.tsx`
file convention; section pages and blog posts have clean OG URLs. Low priority.

### History (original backlog state)

### Done — Slice 0 (test harness + shared primitives)
- `bunfig.toml`, `src/test/setup.ts` (happy-dom + `@testing-library/jest-dom` +
  `mock.module("@/i18n/navigation")`), `src/test/render.tsx` (`renderWithIntl`).
- `package.json` → `"test": "bun test"`. `tsconfig.json` excludes `**/*.test.*` +
  `src/test/**` from `next build` typecheck.
- Backfill specs: `src/lib/{seo,lead,structured-data}.test.ts`,
  `src/components/sections/Faq.test.tsx` — **20 tests green**.
- UI primitives: `src/components/ui/{Prose,Breadcrumbs,Stat}.tsx`.
- `src/lib/structured-data.ts` gained `articleSchema()` and `offerSchema()`.
- `src/config/pricing.ts` (mock plan ids + THB prices + `formatThb`).

### Partial — Slice 1
- `messages/th.json` has `services.hub` + `services.detail.<slug>` for all 7 slugs
  (keys: `metaTitle`, `metaDescription`, `title`, `intro`, `includedTitle`,
  `included` [5 strings], `faq` {`eyebrow`, `title`, `items` [3 × {question,answer}]}).
- `messages/en.json` does **NOT** have these yet — **first task in 01**.
- `src/components/sections/ServiceHero.tsx` + `IncludedList.tsx` exist but are
  **not wired to any route yet** (dangling, build-safe).
- Routes `/services` and `/services/[slug]` **not created**.

## Conventions (read before touching code)

- **Next.js 16** — read `node_modules/next/dist/docs/` before any unfamiliar API.
  `params`/`searchParams` are `async`. Routing file is `proxy.ts` not `middleware.ts`.
  `next lint` is gone. Turbopack is default.
- **Run via Bun**: `bun run dev` / `bun run build` / `bun test`. Scripts already use
  `bun --bun next …` because the machine's default `node` is x64-under-Rosetta and
  can't load Next's arm64 SWC. Don't "fix" the scripts back.
- **i18n**: `next-intl`, `th` default (no path prefix), `en` at `/en`. Every page:
  - `export function generateStaticParams()` if it has its own dynamic segment
  - `setRequestLocale(locale)` at the top of the page component
  - `generateMetadata` returning `buildMetadata({ locale, path, title, description })`
    from `src/lib/seo.ts` (handles canonical + hreflang + OG)
  - copy in `messages/{th,en}.json`, read with `getTranslations`/`useTranslations`
- **Server Components by default.** `"use client"` only for interactivity
  (`LeadForm` is the current example).
- **JSON-LD**: build objects with `src/lib/structured-data.ts` helpers, render with
  `<JsonLd data={…} />` (`src/components/JsonLd.tsx`).
- **Icons**: `<Icon name="…" />` from `src/components/icons/Icon.tsx`. **No emoji.**
  Add new line-icon paths to that file if needed.
- **Design tokens**: `src/app/globals.css` `@theme` — `brand-*` (orange),
  `ink-*` (warm neutral), `accent-600` (teal, "verified" ticks only). Cards use
  `rounded-card` + `shadow-card`, hover `shadow-lift`. `.reveal` = CSS scroll-in.
  Full rationale: `design-system/manfu-accounting/MASTER.md`.
- **Reusable sections**: `Section`/`SectionHeading`/`Container` (ui),
  `Process` (generic, reads `home.process` — for service pages pass a namespace or
  reuse as-is), `Faq` (takes `namespace` prop → `t.raw("items")`),
  `LeadCta`/`LeadForm` (drop in as the closing CTA on any landing page).
- **Business data**: `src/config/business.ts` — all `TODO(owner)` placeholders.
- **Tests**: co-locate `*.test.ts(x)` next to source. Component tests use
  `renderWithIntl` from `@/test/render`. Run `bun test`. Keep ≥80% on new `lib/*`.
- **GateGuard**: the ecc plugin's fact-forcing hook is disabled via
  `.claude/settings.local.json` `env.ECC_DISABLED_HOOKS`. If it starts nagging on
  every write, the session's cwd isn't the project root — restart from the project.

## Definition of done (per task)

- `bun run build` green (static export of all locale routes)
- `bun test` green, new behavior covered
- `view-source` on a built page: one `<h1>`, canonical, hreflang pair, JSON-LD present
- no new `next build` warnings
- conventional commit staged (do NOT commit — Gate 2 is the owner's call)
