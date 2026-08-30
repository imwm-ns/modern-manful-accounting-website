import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, offerSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { PricingTable } from "@/components/sections/PricingTable";
import { Faq } from "@/components/sections/Faq";
import { LeadCta } from "@/components/sections/LeadCta";
import { pricingPlanIds, pricingMonthly } from "@/config/pricing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });
  return buildMetadata({
    locale,
    path: "/pricing",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "pricing" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const crumbs = [
    { name: nav("home"), path: "/" },
    { name: nav("pricing"), path: "/pricing" },
  ];

  return (
    <>
      <Section tone="white">
        <Container>
          <Breadcrumbs items={crumbs} />
          <div className="mb-12 mt-6 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-brand-700">
              {t("eyebrow")}
            </p>
            <h1 className="text-3xl font-bold text-ink-900 sm:text-4xl">
              {t("title")}
            </h1>
            <p className="mt-4 text-lg text-ink-700">{t("description")}</p>
          </div>
          <PricingTable />
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-ink-500">
            {t("note")}
          </p>
        </Container>
      </Section>

      <Faq namespace="pricing.faq" />
      <LeadCta />

      <JsonLd
        data={[
          breadcrumbSchema(locale, crumbs),
          offerSchema(
            locale,
            pricingPlanIds.map((id) => ({
              name: t(`plans.${id}.name`),
              price: pricingMonthly[id],
              path: "/pricing",
            })),
          ),
        ]}
      />
    </>
  );
}
