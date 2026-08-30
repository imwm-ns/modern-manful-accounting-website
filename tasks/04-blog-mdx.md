# Task 04 — Blog (MDX)

**Goal:** `/blog` index + `/blog/[slug]` posts, bilingual, MDX source files with
frontmatter, `Article` + `BreadcrumbList` JSON-LD, dynamic OG image per post.
Organic-SEO foundation; each post links to the relevant `/services/<slug>`.

## Approach decision (already made)

Use **`next-mdx-remote/rsc`** (`compileMDX`) + **`gray-matter`**, reading `.mdx`
files from `content/blog/{th,en}/`. This gives a real content collection with
frontmatter for the index page. Do **not** use the `@next/mdx` page-convention
(no frontmatter listing, awkward for bilingual).

Rationale + the alternative are in `~/.claude/plans/typed-conjuring-zebra.md` §7.

## Step 1 — deps
```
bun add next-mdx-remote gray-matter
bun add -d @types/mdx
```
Check `next-mdx-remote` peer-deps allow React 19 / Next 16 (it's RSC-only, no
client runtime needed for our use). If it fights Next 16, fall back to
`@mdx-js/mdx` `compile()` + `next-mdx-remote-client` — but try the simple path first.

## Step 2 — content files

`content/blog/{th,en}/<slug>.mdx`. 3 starter posts per locale (translations of each
other, **mock but genuinely useful** — a future content person replaces them):

| slug | th title | primary keyword | links to service |
|---|---|---|---|
| `choosing-an-accounting-firm` | เลือกสำนักงานบัญชีอย่างไรให้เหมาะกับธุรกิจ | เลือกสำนักงานบัญชี | `monthly-bookkeeping` |
| `company-registration-checklist` | จดทะเบียนบริษัทต้องเตรียมเอกสารอะไรบ้าง | จดทะเบียนบริษัท เอกสาร | `company-registration` |
| `corporate-income-tax-pnd50` | ยื่นภาษีนิติบุคคล ภ.ง.ด.50 ต้องรู้อะไรบ้าง | ภ.ง.ด.50 | `tax-filing` |

Frontmatter (YAML):
```
---
title: "..."
description: "..."          # 140–160 chars, used for meta + OG
date: "2026-08-01"          # ISO; converted to absolute in code
tags: ["บัญชี", "ภาษี"]
readingMinutes: 6
---
```
Body: 400–700 words, `##`/`###` headings, one `>` blockquote, a bullet list, and a
closing paragraph that links to `/services/<slug>` (use a normal markdown link —
the MDX `a` maps through `mdx-components.tsx`).

## Step 3 — loader `src/lib/blog.ts`
```
import "server-only";
import { cache } from "react";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/i18n/routing";

const ROOT = path.join(process.cwd(), "content/blog");

export type PostMeta = {
  slug: string; locale: Locale;
  title: string; description: string;
  date: string; tags: string[]; readingMinutes: number;
};

export const getAllPosts = cache(async (locale: Locale): Promise<PostMeta[]> => {
  const dir = path.join(ROOT, locale);
  const files = (await fs.readdir(dir)).filter(f => f.endsWith(".mdx"));
  const posts = await Promise.all(files.map(async (f) => {
    const raw = await fs.readFile(path.join(dir, f), "utf8");
    const { data } = matter(raw);
    return { slug: f.replace(/\.mdx$/, ""), locale, ...(data as Omit<PostMeta,"slug"|"locale">) };
  }));
  return posts.sort((a, b) => b.date.localeCompare(a.date));  // newest first
});

export const getPost = cache(async (locale: Locale, slug: string) => {
  try {
    const raw = await fs.readFile(path.join(ROOT, locale, `${slug}.mdx`), "utf8");
    const { data, content } = matter(raw);
    return { meta: { slug, locale, ...(data as ...) }, content };
  } catch { return null; }
});

export const getAllSlugs = cache(async () => {
  const out: { locale: Locale; slug: string }[] = [];
  for (const locale of ["th","en"] as const)
    for (const p of await getAllPosts(locale)) out.push({ locale, slug: p.slug });
  return out;
});
```
**Gotcha:** `process.cwd()` is the project root during `next build` — fine for SSG.
**Gotcha:** `cache()` memoises per-request; safe for build.

## Step 4 — `mdx-components.tsx` (project root, sibling of `src/`)
```
import type { MDXComponents } from "mdx/types";
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    a: (props) => <a {...props} className="text-brand-700 underline" />,
    ...components,
  };
}
```
Wrap rendered content in `<Prose>` (from `src/components/ui/Prose.tsx`) at the page
level, so most element styling comes from `.prose` CSS — keep this file minimal.

## Step 5 — `/blog` index
`src/app/[locale]/blog/page.tsx`:
- `generateMetadata` → `buildMetadata({ path: "/blog", … })` from new `blog.*` messages
  (`metaTitle`, `metaDescription`, `eyebrow`, `title`, `description`, `readTime` ("{n} นาที"),
  `allTag` ("ทั้งหมด")).
- `const posts = await getAllPosts(locale)`.
- Render card grid: each card = date (`Intl.DateTimeFormat`), title (h2 → links to
  `/blog/<slug>`), description, tags, `readingMinutes`.
- Tag filter: simplest = client `<TagFilter/>` that filters an already-rendered
  list by `data-tags` attr (no routing). Acceptable for v1. OR skip filtering.
- JSON-LD: `breadcrumbSchema` + `{ "@type":"Blog", "blogPost": posts.map(p => ({
  "@type":"BlogPosting", headline, url, datePublished })) }`.

## Step 6 — `/blog/[slug]`
`src/app/[locale]/blog/[slug]/page.tsx`:
```
export async function generateStaticParams() {
  return (await getAllSlugs());   // [{locale, slug}] — Next matches both dynamic segs
}
export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);
  if (!post) return {};
  return buildMetadata({ locale, path: `/blog/${slug}`, title: post.meta.title, description: post.meta.description });
}
export default async function PostPage({ params }) {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);
  if (!post) notFound();
  setRequestLocale(locale);
  const { content } = await compileMDX({ source: post.content, options: { parseFrontmatter: false } });
  return (
    <article>
      <Container size="narrow" className="py-14">
        <Breadcrumbs items={[...]} />
        <h1>{post.meta.title}</h1>
        <p>{formattedDate} · {post.meta.readingMinutes} …</p>
        <Prose>{content}</Prose>
      </Container>
      <LeadCta/>
      <JsonLd data={[
        breadcrumbSchema(locale, [...]),
        articleSchema(locale, { title: post.meta.title, description: post.meta.description,
          path: `/blog/${slug}`, datePublished: post.meta.date }),
      ]}/>
    </article>
  );
}
```
`articleSchema` already exists in `src/lib/structured-data.ts`.

## Step 7 — OG image `src/app/[locale]/blog/[slug]/opengraph-image.tsx`
`next/og` `ImageResponse`, 1200×630, brand orange band + post title + "Manfu
Accounting". **Next 16 gotcha:** `params` and `id` are Promises in image files —
`export default async function Image({ params }) { const { slug } = await params; … }`.
See `node_modules/next/dist/docs/01-app/.../opengraph-image.md`.

## Step 8 — sitemap
`src/app/sitemap.ts` — add blog routes: `await getAllPosts("th")` → one entry per
post with locale alternates (only if the same slug exists in `en`; our 3 do).

## Step 9 — tests
- `src/lib/blog.test.ts` — put 2 tiny fixture `.mdx` files under
  `content/blog/th/` for the real posts; assert `getAllPosts("th")` returns them
  newest-first, `getPost("th","<real-slug>")` returns `meta.title`,
  `getPost("th","nope")` returns `null`.
- `src/messages.test.ts` — `blog` key parity.
- Build test: `bun run build` must list `/th/blog/<slug>` ×3 and `/en/blog/<slug>` ×3
  as `● (SSG)`.

## Definition of done
- `bun run build` green, all blog routes SSG, `/sitemap.xml` includes posts.
- `bun test` green.
- `curl /blog` → post cards; `curl /blog/<slug>` → one `<h1>`, `Article` +
  `BreadcrumbList` JSON-LD, `<article>` with `.prose` body, canonical + hreflang.
- `curl /blog/<slug>/opengraph-image` → 200 `image/png`.
