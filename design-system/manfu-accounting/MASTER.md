# Manfu Accounting — Design System (MASTER)

Source: `ui-ux-pro-max` design intelligence (v2.13.0) + brand constraint (orange + white).
The generator's default leaned dark-mode/navy for "finance"; we **override to a light,
warm, orange-accented system** because the brand is fixed and the goal is a bright,
approachable lead-gen landing page — not an enterprise portal.

## Direction

- **Pattern:** Trust & Authority + Conversion — Hero (credibility) → Proof (stats/certs)
  → Services overview → Process → Social proof → FAQ → Lead CTA.
- **Style:** Clean, light, generous white space. Accent (orange) reserved for CTAs,
  active states, and key numbers — never large fills of saturated orange.
- **Motion:** Subtle only (3/10). Scroll-reveal: opacity + 12px rise, 350ms, `power1.out`
  equivalent. CSS `animation-timeline: view()`; content is fully visible without it.
  Always honour `prefers-reduced-motion`.
- **Density:** Standard (4/10). Section padding 64–96px; card padding 24–32px.

## Typography — "Financial Trust"

- **All text:** `IBM Plex Sans` (Latin) + `IBM Plex Sans Thai` (Thai) — one superfamily,
  designed together, conveys trust/precision. Weights 400/500/600/700.
- Base 16px / line-height 1.65 body, 1.2 headings. Headings `letter-spacing: -0.01em`,
  `text-wrap: balance`. Thai renders from the Thai face via fallback order.

## Color tokens

Light only. `color-scheme: light`.

| Token | Value | Use |
|---|---|---|
| `--color-brand-50…900` | `#fff7ed` → `#7c2d12` | orange scale |
| primary CTA bg | `brand-700` `#c2410c`, hover `brand-800` | buttons — white text, AA 5.9:1 |
| CTA text/links on white | `brand-700` `#c2410c` | inline links, "view all" |
| `--color-ink-900` | `#1c1917` | headings, primary text |
| `--color-ink-700` | `#44403c` | body text |
| `--color-ink-500` | `#78716c` | muted / captions |
| `--color-ink-200` | `#e7e5e4` | borders |
| `--color-ink-100 / 50` | `#f5f5f4` / `#fafaf9` | muted surfaces / section tint |
| `--color-accent-600` | `#0f766e` (teal) | "positive/verified" ticks, trust marks |
| surface | `#ffffff` | cards |

## Effects

- Shadows: **neutral and restrained** (`rgba(28,25,23,·)`), no orange glow.
  - card: `0 1px 3px /.06`, `0 10px 30px /.05`
  - hover lift: `translateY(-2px)` + slightly stronger neutral shadow + border → `brand-200`
- Radius: cards `1rem`, pills `9999px`, inputs `0.75rem`.
- Focus ring: `2px solid brand-700`, `offset 2px`.

## Icons

**No emoji.** Inline SVG line icons, 24px, `stroke: currentColor`, width 1.75,
round caps/joins. Set in `src/components/icons/Icon.tsx`.

## Component treatments

- **Hero:** left-aligned copy; right side = stat panel (years / clients / response)
  on a white card with soft shadow over a `brand-50→white` wash + faint dotted grid.
- **TrustBar:** thin strip under hero — registration status, years, clients, "reply in 1 day".
- **Service cards:** SVG icon in a `brand-50` rounded square, title, summary, hover lift + arrow.
- **Process:** numbered brand badges, connecting hairline on desktop, 4-up.
- **FAQ:** `<details>` (zero JS), SVG plus→minus toggle, `brand-50` hover.
- **Lead form:** visible labels + `*` on required, `brand` focus border,
  loading→success/error states, reassurance line under submit.
- **Mobile CTA bar:** phone (outline) + LINE (solid brand), SVG icons.

## Pre-delivery checklist

- [ ] No emoji as icons — SVG only
- [ ] Text contrast ≥ 4.5:1
- [ ] Visible focus on all interactive elements
- [ ] `prefers-reduced-motion` respected
- [ ] Hover transitions 150–300ms
- [ ] Responsive at 375 / 768 / 1024 / 1440
- [ ] Touch targets ≥ 44×44px
