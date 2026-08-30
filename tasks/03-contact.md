# Task 03 — Contact page

**Goal:** `/contact` — the destination of every "Get a free quote" / "Contact" CTA
across the site. Lead form + full NAP + map + hours. `ContactPage` + `LocalBusiness`
+ `BreadcrumbList` JSON-LD.

## Already in place
- `src/components/sections/LeadForm.tsx` (client) + `LeadCta.tsx` (wraps it with
  the phone/LINE panel). Reuse `LeadForm` directly here in a page-specific layout,
  or reuse `LeadCta` whole.
- `src/app/api/lead/route.ts` — POST endpoint, zod + honeypot + rate limit +
  optional Resend. No change needed.
- `src/config/business.ts` — `phone`, `phoneDisplay`, `email`, `lineId`, `lineUrl`,
  `facebookUrl`, `address.*` (bilingual), `geo.{latitude,longitude}`, `openingHours`.
- `src/lib/structured-data.ts` → `accountingServiceSchema` (the LocalBusiness),
  `breadcrumbSchema`.

## Messages — add `contact.*` to `messages/{th,en}.json`
```
"contact": {
  "metaTitle": "ติดต่อสำนักงานบัญชีหม่านฟู๋ | สมุทรปราการ",
  "metaDescription": "ติดต่อหม่านฟู๋ การบัญชี โทร ...  LINE ...  หรือกรอกฟอร์มขอใบเสนอราคาฟรี ตอบกลับภายใน 1 วันทำการ",
  "eyebrow": "ติดต่อเรา",
  "title": "คุยกับเราเรื่องบัญชีและภาษีของคุณ",
  "lead": "ตอบกลับภายใน 1 วันทำการ ปรึกษาเบื้องต้นไม่มีค่าใช้จ่าย",
  "channelsTitle": "ช่องทางติดต่อ",
  "phoneLabel": "โทรศัพท์",
  "lineLabel": "LINE Official",
  "emailLabel": "อีเมล",
  "addressLabel": "ที่อยู่สำนักงาน",
  "hoursLabel": "เวลาทำการ",
  "hoursValue": "จันทร์–ศุกร์ 09:00–18:00 น. (ปิดเสาร์–อาทิตย์และวันหยุดนักขัตฤกษ์)",
  "mapTitle": "แผนที่สำนักงาน",
  "directions": "เปิดใน Google Maps",
  "formTitle": "ขอใบเสนอราคา"
}
```
(`form.*` field labels are already under `home.cta.form` — reuse that namespace in
`LeadForm`; do not duplicate.)

## Page — `src/app/[locale]/contact/page.tsx`
Server Component.
- `generateMetadata` → `buildMetadata({ path: "/contact", … })`.
- Layout: `<Section>` with a 2-col grid:
  - **left:** `<ContactDetails/>` — channel list (`<Icon>` + label + value, each a
    real link: `tel:`, `business.lineUrl`, `mailto:`), address block from
    `business.address.<locale>`, hours from `contact.hoursValue`, then `<MapEmbed/>`.
  - **right:** the lead form in a white card (`<LeadForm/>` under a `contact.formTitle` heading).
- JSON-LD:
  ```
  <JsonLd data={[
    breadcrumbSchema(locale, [{name: nav.home, path:"/"}, {name: nav.contact, path:"/contact"}]),
    accountingServiceSchema(locale),   // full LocalBusiness — appropriate here and on home
    { "@context":"https://schema.org", "@type":"ContactPage", "url": localizedUrl(locale,"/contact") },
  ]}/>
  ```
  (`accountingServiceSchema` is already emitted globally in `[locale]/layout.tsx` —
  duplicating on `/contact` is acceptable and common. If you'd rather not, skip it here.)

## Components
### `src/components/sections/ContactDetails.tsx`
Server. Reads `contact.*` + `business`. Each channel row: 44px+ tap target,
`data-analytics="click_phone" | "click_line" | "click_email"` (wired in Task 05).

### `src/components/sections/MapEmbed.tsx`
Server. A Google Maps embed **iframe**, no API key needed:
```
<iframe
  title={t("mapTitle")}
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  className="h-72 w-full rounded-card border border-ink-200"
  src={`https://www.google.com/maps?q=${business.geo.latitude},${business.geo.longitude}&z=15&output=embed`}
/>
```
Plus a text link below: `https://www.google.com/maps/search/?api=1&query=<lat>,<lng>`
→ `contact.directions`.
**Gotcha:** the coords in `business.ts` are a `TODO(owner)` approximation — the map
will point at roughly the right area of Bang Bo until real coords land. Note in commit.
**CSP/perf:** the iframe is lazy; it's the only third-party embed on the site. Fine
for Lighthouse as long as `loading="lazy"` stays.

## Tests
- `src/components/sections/ContactDetails.test.tsx` — `renderWithIntl` → asserts a
  `tel:` link with `business.phone`, a link to `business.lineUrl`, address locality
  text present.
- `src/components/sections/MapEmbed.test.tsx` — iframe has a non-empty `title`,
  `loading="lazy"`, and `src` contains the geo coords.
- Extend `src/messages.test.ts` (from Task 01) — `contact` key parity th/en.

## Definition of done
- `bun run build` → `/th/contact`, `/en/contact` `● (SSG)`.
- `bun test` green.
- `curl` → one `<h1>`, canonical + hreflang, `ContactPage` + `LocalBusiness` +
  `BreadcrumbList` JSON-LD, the map iframe present with a title.
- Manual: submitting the form still hits `/api/lead` and returns `{ ok: true }`
  (or the configured error when no `RESEND_API_KEY`).
