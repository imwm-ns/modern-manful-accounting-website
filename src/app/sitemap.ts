import type { MetadataRoute } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { siteUrl } from "@/config/site";
import { localizedPath } from "@/lib/seo";
import { serviceSlugs } from "@/config/services";
import { getAllPosts } from "@/lib/blog";

const staticPaths = [
  "/",
  "/services",
  "/pricing",
  "/about",
  "/blog",
  "/contact",
  ...serviceSlugs.map((slug) => `/services/${slug}`),
];

function entry(
  path: string,
  locales: readonly Locale[] = routing.locales,
): MetadataRoute.Sitemap[number] {
  const primary = locales.includes(routing.defaultLocale)
    ? routing.defaultLocale
    : locales[0];
  return {
    url: `${siteUrl}${localizedPath(primary, path)}`,
    changeFrequency: path === "/blog" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
    alternates: {
      languages: Object.fromEntries(
        locales.map((l) => [
          l === "th" ? "th-TH" : "en-US",
          `${siteUrl}${localizedPath(l, path)}`,
        ]),
      ),
    },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [thPosts, enPosts] = await Promise.all([
    getAllPosts("th"),
    getAllPosts("en"),
  ]);
  const enSlugs = new Set(enPosts.map((p) => p.slug));

  // One entry per Thai post; advertise the `en` alternate only when it exists.
  const blogEntries = thPosts.map((post) =>
    entry(
      `/blog/${post.slug}`,
      enSlugs.has(post.slug) ? routing.locales : (["th"] as const),
    ),
  );
  const enOnly = enPosts
    .filter((p) => !thPosts.some((t) => t.slug === p.slug))
    .map((p) => entry(`/blog/${p.slug}`, ["en"] as const));

  return [...staticPaths.map((p) => entry(p)), ...blogEntries, ...enOnly];
}
