import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import {
  breadcrumbSchema,
  faqPageSchema,
  serviceSchema,
} from "@/lib/structured-data";
import { JsonLd } from "@/components/JsonLd";
import { ServiceHero } from "@/components/sections/ServiceHero";
import { IncludedList } from "@/components/sections/IncludedList";
import { Process } from "@/components/sections/Process";
import { Faq } from "@/components/sections/Faq";
import { LeadCta } from "@/components/sections/LeadCta";
import { serviceSlugs, type ServiceSlug } from "@/config/services";

function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value);
}

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) return {};
  const t = await getTranslations({
    locale,
    namespace: `services.detail.${slug}`,
  });
  return buildMetadata({
    locale,
    path: `/services/${slug}`,
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isServiceSlug(slug)) notFound();
  setRequestLocale(locale);

  const s = await getTranslations({
    locale,
    namespace: `services.detail.${slug}`,
  });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const crumbs = [
    { name: nav("home"), path: "/" },
    { name: nav("services"), path: "/services" },
    { name: s("title"), path: `/services/${slug}` },
  ];
  const faqItems = s.raw("faq.items") as { question: string; answer: string }[];

  return (
    <>
      <ServiceHero slug={slug} crumbs={crumbs} />
      <IncludedList slug={slug} />
      <Process />
      <Faq namespace={`services.detail.${slug}.faq`} />
      <LeadCta />
      <JsonLd
        data={[
          breadcrumbSchema(locale, crumbs),
          serviceSchema(locale, {
            name: s("title"),
            description: s("intro"),
            path: `/services/${slug}`,
          }),
          faqPageSchema(faqItems),
        ]}
      />
    </>
  );
}
