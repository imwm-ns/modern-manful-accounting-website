import "server-only";
import { cache } from "react";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { routing, type Locale } from "@/i18n/routing";

const ROOT = path.join(process.cwd(), "content/blog");

export type PostMeta = {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingMinutes: number;
};

const frontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}/, "date must be ISO (YYYY-MM-DD)"),
  tags: z.array(z.string()).default([]),
  readingMinutes: z.number().int().positive().default(5),
});

/** Parse + validate one .mdx file; returns null (and warns) on bad frontmatter. */
async function readPost(
  dir: string,
  file: string,
  locale: Locale,
): Promise<{ meta: PostMeta; content: string } | null> {
  const raw = await fs.readFile(path.join(dir, file), "utf8");
  const { data, content } = matter(raw);
  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    console.warn(
      `[blog] skipping ${locale}/${file}: ${parsed.error.issues.map((i) => i.message).join(", ")}`,
    );
    return null;
  }
  return {
    meta: { slug: file.replace(/\.mdx$/, ""), locale, ...parsed.data },
    content,
  };
}

export const getAllPosts = cache(
  async (locale: Locale): Promise<PostMeta[]> => {
    const dir = path.join(ROOT, locale);
    let files: string[];
    try {
      files = (await fs.readdir(dir)).filter((f) => f.endsWith(".mdx"));
    } catch {
      return [];
    }
    const posts = (
      await Promise.all(files.map((file) => readPost(dir, file, locale)))
    ).filter((p): p is NonNullable<typeof p> => p !== null);
    return posts
      .map((p) => p.meta)
      .sort((a, b) => b.date.localeCompare(a.date));
  },
);

const SAFE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const getPost = cache(async (locale: Locale, slug: string) => {
  if (!SAFE_SLUG.test(slug)) return null; // guard against path traversal
  const dir = path.join(ROOT, locale);
  try {
    await fs.access(path.join(dir, `${slug}.mdx`));
  } catch {
    return null;
  }
  return readPost(dir, `${slug}.mdx`, locale);
});

/** All (locale, slug) pairs — for `generateStaticParams` and the sitemap. */
export const getAllSlugs = cache(async () => {
  const out: { locale: Locale; slug: string }[] = [];
  for (const locale of routing.locales) {
    for (const post of await getAllPosts(locale)) {
      out.push({ locale, slug: post.slug });
    }
  }
  return out;
});
