# Task 06 — Sitemap / OG polish + final review + Gate 2

Wrap-up task. No new pages — tighten what tasks 01–05 produced, then hand back for
the commit gate.

## Step 1 — sitemap completeness
`src/app/sitemap.ts` currently enumerates a hardcoded `staticPaths` list. After
tasks 01–04 it must also cover:
- `/pricing`, `/about`, `/contact` — already in the list, confirm.
- blog posts — add dynamically (Task 04 step 8 covers this; verify it landed).
- Confirm every route in the build output appears in `curl /sitemap.xml`, each with
  `th-TH` + `en-US` `<xhtml:link rel="alternate">`.

## Step 2 — default OG image
`src/app/[locale]/opengraph-image.tsx` — one static-ish branded OG for every page
that doesn't set its own (home, services hub, pricing, about, contact). `next/og`
`ImageResponse`, 1200×630: off-white ground, orange `brand-700` block, "หม่านฟู๋ การบัญชี
· Manfu Accounting", tagline. **Next 16:** `params` is a Promise even here.
Blog posts already have their own from Task 04.

Also add `twitter-image.tsx` OR let Next reuse `opengraph-image` for Twitter (it
does by default when only OG is present — confirm in built `<head>`).

## Step 3 — `next.config.ts` redirects
Still `return []`. Populate only once the **legacy site URL list** is captured
(blocked on owner — see plan). If/when available, map old paths → new. Leave a
`// TODO(owner): legacy redirects` comment.

## Step 4 — favicon / icons
`src/app/favicon.ico` exists (Next default). Replace with a Manfu mark when the
owner provides a logo. Add `src/app/icon.png` (512×512, used by
`organizationSchema` `logo`) and `src/app/apple-icon.png`. Until then, generate a
simple orange "M" via `src/app/icon.tsx` (`ImageResponse`, 512×512) so the
`Organization` `logo` URL resolves.

## Step 5 — full build + test + perf smoke
```
bun run build          # all routes ● (SSG), zero warnings
bun test               # all green, coverage ≥80% on src/lib/*
```
Then, with `bun run start` on `:3000`, run Lighthouse (mobile) on:
- `/` (home), `/services/tax-filing` (a landing page), `/blog/<slug>`
Targets: Performance ≥ 95, SEO 100, Best Practices ≥ 95, Accessibility ≥ 95;
LCP < 2.0s, CLS < 0.1. The `ecc:chrome-devtools` MCP `lighthouse_audit` tool can
run these if connected; otherwise document manual numbers.

Fix anything red before the gate. Common culprits: unsized images (use `next/image`
with width/height everywhere real images get added), the Maps iframe (keep
`loading="lazy"`), font preload.

## Step 6 — structured-data validation
Paste built HTML for one of each page type into Google Rich Results Test:
home (`LocalBusiness`), a service (`Service` + `FAQPage`), pricing (`AggregateOffer`),
a blog post (`Article`), any page (`BreadcrumbList`). All must be valid, zero errors.

## Step 7 — review (pipeline phase 5)
Run `/code-review` (or the `ecc:react-review` + `typescript-reviewer` agents) over
the full diff. **Security-review trigger is hit** (lead API + Maps iframe +
form input) → also run `security-reviewer`. Resolve every CRITICAL / HIGH finding
before the gate.

## Step 8 — Gate 2 (commit)
Present to the owner:
- the diff summary (files added/changed per slice)
- proposed conventional commits, one per slice:
  - `test: add bun test harness + backfill lib specs`  ← Slice 0 (already done, uncommitted)
  - `feat: services hub and detail landing pages`
  - `feat: pricing and about pages`
  - `feat: contact page with map and lead form`
  - `feat: MDX blog with Article schema and OG images`
  - `feat: GTM analytics and conversion tracking (env-gated)`
  - `chore: sitemap, default OG image, icons`
- **Do not commit** until the owner confirms. If on `master`/`main`, branch first
  (`feat/phase-2-pages`).

## Definition of done
- Every task 01–05 "definition of done" satisfied.
- `bun run build` + `bun test` green, Lighthouse targets met (or gaps documented
  with a reason).
- Rich Results Test clean for all page types.
- Review findings resolved.
- Commits staged and described; owner asked to confirm Gate 2.
