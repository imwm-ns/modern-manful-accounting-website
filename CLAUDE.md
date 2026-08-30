@AGENTS.md

# modern-manfu-website

Marketing site for **Manfu Accounting Management** (Thai accounting & tax firm, Samut Prakan).
Bilingual **Thai (default) / English**, deployed on Vercel. Goal: fast, SEO-strong
Google Ads landing pages + conversion (call / LINE / lead form) + a blog.

## Stack

- **Next.js 16** (App Router, Turbopack, React 19.2) + TypeScript.
- **Tailwind CSS v4** (`@theme` tokens; brand = orange + white).
- **next-intl** for i18n routing (`/` = th, `/en` = en).
- Content: MDX blog under `content/blog/{th,en}/`.

## Tooling: use Bun

- `bun install` (not npm/yarn/pnpm)
- `bun run dev` / `bun run build` / `bun run start`
- `bun test` for tests, `bunx <pkg>` instead of `npx`
- Bun auto-loads `.env*`; don't add `dotenv`.

## Node arch / SWC

Next.js 16 loads a native SWC binary matching the running runtime's arch. The default
`node` on this machine (nvm `v24.15.0`) is **x86-64 under Rosetta**, and `bun` only
installs the arm64 SWC binary — so plain `next dev` under that node fails with
"Failed to load SWC binary for darwin/x64".

**Fix applied:** only the `dev` script uses `bun --bun next dev` (Bun's arm64 runtime
picks up `@next/swc-darwin-arm64`). `build`/`start` are plain `next` — running Next 16's
build under `bun --bun` **segfaults Bun on Vercel's Linux**, and Vercel has native node
anyway. To build locally on this Rosetta-node machine, use `bun run build:local`
(bun --bun) or an arm64 node: `PATH=/opt/homebrew/bin:$PATH bun run build`.

Best permanent fix: make the default node arm64 —
`nvm install 24 --arch=arm64 --reinstall-packages-from=24 && nvm alias default 24` —
then every script works with plain node.

## Next.js 16 reminders

- Read `node_modules/next/dist/docs/` before using an unfamiliar API — this version
  has breaking changes vs. older Next.js.
- `params` / `searchParams` / `cookies()` / `headers()` are **async** — always `await`.
- The routing file is `proxy.ts` (the old `middleware.ts` name is deprecated); no `edge`
  runtime there.
- `next lint` is gone — run `eslint` directly.
- Testing `bun run dev` from a phone/other LAN device: Next 16 blocks its dev JS
  from non-localhost origins, so the page loads but nothing interactive works.
  `next.config.ts` → `allowedDevOrigins` already lists common private ranges;
  add your LAN IP there if it differs, and **restart** `bun run dev`.
- Root-level extensionless metadata routes (`/icon`) are excluded from `proxy.ts`'s
  matcher so next-intl doesn't redirect them to `/en/icon`.
