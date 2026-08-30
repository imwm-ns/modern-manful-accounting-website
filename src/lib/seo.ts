import type { Metadata } from "next";
import { routing, type Locale } from "@/i18n/routing";
import { siteUrl, defaultOgLocale } from "@/config/site";

/**
 * Build a localized URL path. `th` (default locale) has no prefix; `en` is
 * prefixed with `/en`. `path` must start with `/` (use `/` for the home page).
 */
export function localizedPath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path.replace(/\/$/, "");
  return locale === routing.defaultLocale ? `${clean || "/"}` : `/en${clean}`;
}

export function localizedUrl(locale: Locale, path: string): string {
  return `${siteUrl}${localizedPath(locale, path)}`;
}

type BuildMetadataArgs = {
  locale: Locale;
  /** Route path without locale prefix, e.g. "/services/tax-filing". */
  path: string;
  title: string;
  description: string;
  /** Absolute or root-relative OG image URL. Defaults to the route's OG image. */
  image?: string;
  /** Set true on thank-you pages, filtered lists, etc. */
  noindex?: boolean;
};

export function buildMetadata({
  locale,
  path,
  title,
  description,
  image,
  noindex,
}: BuildMetadataArgs): Metadata {
  const canonical = localizedPath(locale, path);
  // Default to the section OG image at its clean (unprefixed for th) URL. Passing
  // it explicitly avoids Next emitting a `/th/opengraph-image` that then redirects.
  const ogImage = image ?? localizedUrl(locale, "/opengraph-image");
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l === "th" ? "th-TH" : "en-US", localizedPath(l, path)]),
  );

  return {
    title,
    description,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical,
      languages: {
        ...languages,
        "x-default": localizedPath(routing.defaultLocale, path),
      },
    },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: "Manfu Accounting",
      locale: defaultOgLocale[locale],
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
