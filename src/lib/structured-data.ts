import type { Locale } from "@/i18n/routing";
import { siteUrl } from "@/config/site";
import { business } from "@/config/business";
import { localizedUrl } from "@/lib/seo";

const dayMap: Record<string, string> = {
  Mo: "Monday",
  Tu: "Tuesday",
  We: "Wednesday",
  Th: "Thursday",
  Fr: "Friday",
  Sa: "Saturday",
  Su: "Sunday",
};

/** AccountingService (a LocalBusiness subtype) — use on home + contact pages. */
export function accountingServiceSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "AccountingService",
    "@id": `${siteUrl}/#business`,
    name: business.legalName[locale],
    alternateName: business.legalName[locale === "th" ? "en" : "th"],
    url: localizedUrl(locale, "/"),
    telephone: business.phone,
    email: business.email,
    priceRange: business.priceRange,
    foundingDate: String(business.foundingYear),
    image: localizedUrl(locale, "/opengraph-image"),
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.streetAddress[locale],
      addressLocality: business.address.addressLocality[locale],
      addressRegion: business.address.addressRegion[locale],
      postalCode: business.address.postalCode,
      addressCountry: business.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    openingHoursSpecification: business.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days.map((d) => dayMap[d]),
      opens: slot.opens,
      closes: slot.closes,
    })),
    areaServed: business.serviceAreas[locale].map((name) => ({
      "@type": "AdministrativeArea",
      name,
    })),
    sameAs: [business.facebookUrl].filter(Boolean),
  };
}

export function organizationSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: business.legalName[locale],
    url: siteUrl,
    logo: localizedUrl(locale, "/opengraph-image"),
    sameAs: [business.facebookUrl].filter(Boolean),
  };
}

export function websiteSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: business.legalName[locale],
    inLanguage: locale === "th" ? "th-TH" : "en-US",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function faqPageSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function breadcrumbSchema(
  locale: Locale,
  crumbs: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: localizedUrl(locale, crumb.path),
    })),
  };
}

export function articleSchema(
  locale: Locale,
  {
    title,
    description,
    path,
    datePublished,
    dateModified,
    image,
  }: {
    title: string;
    description: string;
    path: string;
    datePublished: string;
    dateModified?: string;
    image?: string;
  },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: locale === "th" ? "th-TH" : "en-US",
    datePublished,
    dateModified: dateModified ?? datePublished,
    image: image ? [image] : undefined,
    mainEntityOfPage: localizedUrl(locale, path),
    author: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

/** Offer / AggregateOffer for the pricing page. Prices in THB. */
export function offerSchema(
  locale: Locale,
  offers: { name: string; price: number; path: string }[],
) {
  const prices = offers.map((o) => o.price);
  return {
    "@context": "https://schema.org",
    "@type": "AggregateOffer",
    priceCurrency: "THB",
    lowPrice: Math.min(...prices),
    highPrice: Math.max(...prices),
    offerCount: offers.length,
    offers: offers.map((o) => ({
      "@type": "Offer",
      name: o.name,
      price: o.price,
      priceCurrency: "THB",
      url: localizedUrl(locale, o.path),
      availability: "https://schema.org/InStock",
    })),
  };
}

export function itemListSchema(
  locale: Locale,
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: localizedUrl(locale, item.path),
    })),
  };
}

export function serviceSchema(
  locale: Locale,
  { name, description, path }: { name: string; description: string; path: string },
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    name,
    description,
    url: localizedUrl(locale, path),
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: business.serviceAreas[locale].map((n) => ({
      "@type": "AdministrativeArea",
      name: n,
    })),
  };
}
