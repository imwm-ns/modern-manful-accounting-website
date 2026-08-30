# Task 02 — Pricing + About pages

Two marketing pages. Both static, both bilingual, both end in `<LeadCta/>`.

## `/pricing`

**Goal:** 3 mock packages (`starter` / `business` / `complete`), transparent
monthly pricing, feature comparison, pricing FAQ, `Offer` JSON-LD.

### Already in place
- `src/config/pricing.ts` — `pricingPlanIds`, `pricingMonthly` (THB: 1500 / 3500 /
  6500), `pricingHighlighted = "business"`, `formatThb(amount, locale)`.
- `src/lib/structured-data.ts` → `offerSchema(locale, offers: {name, price, path}[])`
  → `AggregateOffer` + per-plan `Offer`.
- `src/components/ui/Stat.tsx`.

### Messages — add `pricing.*` to `messages/{th,en}.json`
```
"pricing": {
  "metaTitle": "...", "metaDescription": "...",
  "eyebrow": "ค่าบริการ", "title": "...", "description": "...",
  "perMonth": "/ เดือน",
  "highlightBadge": "ยอดนิยม",
  "cta": "ขอใบเสนอราคา",
  "note": "ราคาเป็นราคาเริ่มต้น ปรับตามปริมาณเอกสารจริง — ขอใบเสนอราคาเพื่อราคาที่แน่นอน",
  "plans": {
    "starter":  { "name": "เริ่มต้น",   "tagline": "ธุรกิจใหม่ เอกสารไม่เยอะ", "features": ["...", "..."] },
    "business": { "name": "ธุรกิจ",     "tagline": "SME ที่กำลังโต",          "features": ["...", "..."] },
    "complete": { "name": "ครบวงจร",    "tagline": "ดูแลบัญชี ภาษี งบ ครบ",   "features": ["...", "..."] }
  },
  "compareTitle": "เปรียบเทียบแพ็กเกจ",
  "faq": { "eyebrow": "...", "title": "...", "items": [ {question,answer} ×4 ] }
}
```
Feature lists: 5–7 bullets each, cumulative (business ⊃ starter, complete ⊃ business).
Mock content is fine — mark the file's top-level with a comment isn't possible in
JSON, so note in the commit body that prices/features are placeholder.

### Page — `src/app/[locale]/pricing/page.tsx`
- `generateMetadata` → `buildMetadata({ path: "/pricing", … })` from `pricing.metaTitle/Description`.
- Sections:
  1. `<Section>` heading (`pricing.eyebrow/title/description`).
  2. `<PricingTable/>` — 3 cards, `pricingHighlighted` gets a ring + `highlightBadge`.
     Each card: name, tagline, `formatThb(pricingMonthly[id], locale)` + `perMonth`,
     feature list with `<Icon name="check" className="text-accent-600"/>`, a
     `<Button href="/contact">` CTA.
  3. `pricing.note` line under the cards.
  4. `<Faq namespace="pricing.faq" />`.
  5. `<LeadCta/>`.
- JSON-LD: `breadcrumbSchema` + `offerSchema(locale, pricingPlanIds.map(id => ({
  name: t(`plans.${id}.name`), price: pricingMonthly[id], path: "/pricing" })))`.

### Component — `src/components/sections/PricingTable.tsx`
Client not needed (no interactivity unless you add a monthly/annual toggle — skip
for v1). Pure Server Component reading `pricing.*`.

### Tests
- `src/config/pricing.test.ts` — `formatThb(3500, "th")` contains "3,500";
  `pricingHighlighted` is one of `pricingPlanIds`; prices strictly increasing.
- `src/components/sections/PricingTable.test.tsx` — renders 3 plan names, the
  highlighted plan has the badge text, each card has a link to `/contact`.
- `src/lib/structured-data.test.ts` — extend: `offerSchema` `lowPrice`/`highPrice`
  match min/max, `offerCount === 3`.

---

## `/about`

**Goal:** firm story, values, mock team, credentials, stats. Builds trust for both
ads and organic. `AboutPage` + `BreadcrumbList` JSON-LD.

### Messages — add `about.*`
```
"about": {
  "metaTitle": "...", "metaDescription": "...",
  "eyebrow": "เกี่ยวกับเรา", "title": "...", "lead": "...(1–2 sentence intro)",
  "story": ["ย่อหน้า 1", "ย่อหน้า 2", "ย่อหน้า 3"],
  "statsTitle": "...",
  "stats": [ {"value": "10+", "label": "ปีของประสบการณ์"}, {"value": "200+", "label": "ลูกค้า"}, {"value": "98%", "label": "ต่อสัญญาทุกปี"} ],
  "valuesTitle": "...",
  "values": [ {"title": "...", "description": "..."} ×4 ],   // pair each with an Icon name
  "teamTitle": "...",
  "team": [ {"name": "ชื่อ (mock)", "role": "ผู้จัดการฝ่ายบัญชี", "bio": "..."} ×3 ],
  "credentialsTitle": "...",
  "credentials": ["ผู้ทำบัญชีขึ้นทะเบียนกับสภาวิชาชีพบัญชี", "สมาชิกสภาวิชาชีพบัญชีฯ", "..."]
}
```
Team names/photos are mock — use initials avatars (see component). Add a
`TODO(owner)` note in the commit body.

### Page — `src/app/[locale]/about/page.tsx`
Sections: hero (eyebrow/title/lead) → story (`Prose` or plain `<p>` stack) →
stats row (`<Stat/>` ×3) → values grid (`<ValueGrid/>`) → team (`<TeamGrid/>`) →
credentials list → `<LeadCta/>`.

JSON-LD: `breadcrumbSchema` + `{ "@context":"https://schema.org", "@type":"AboutPage",
"mainEntity": { "@id": siteUrl + "/#organization" } }` (add an `aboutPageSchema`
helper, or inline).

### Components
- `src/components/sections/ValueGrid.tsx` — reads `about.values`, 2×2 grid, each
  cell an `<Icon>` + title + description. Map value index → icon name
  (`shield`, `users`, `check`, `chart` are available).
- `src/components/sections/TeamGrid.tsx` — reads `about.team`, 3 cards, avatar =
  `<div>` with first-letter initials on `bg-brand-100 text-brand-800`.

### Tests
- `src/components/sections/ValueGrid.test.tsx` — renders 4 value titles.
- `src/components/sections/TeamGrid.test.tsx` — renders 3 member names + roles.

## Definition of done (both pages)
- `bun run build` → `/th/pricing`, `/en/pricing`, `/th/about`, `/en/about` all `● (SSG)`.
- `bun test` green.
- `curl` → one `<h1>`, canonical + hreflang, JSON-LD (`AggregateOffer` on pricing,
  `AboutPage` on about, `BreadcrumbList` on both).
- Rich Results Test: pricing `Offer`/`AggregateOffer` valid.
