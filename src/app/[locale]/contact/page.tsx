import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import {
  accountingServiceSchema,
  breadcrumbSchema,
} from "@/lib/structured-data";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { LeadForm } from "@/components/sections/LeadForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return buildMetadata({
    locale,
    path: "/contact",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "contact" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const crumbs = [
    { name: nav("home"), path: "/" },
    { name: nav("contact"), path: "/contact" },
  ];

  return (
    <>
      <Section tone="white">
        <Container>
          <Breadcrumbs items={crumbs} />
          <p className="mb-3 mt-6 text-sm font-semibold uppercase tracking-wide text-brand-700">
            {t("eyebrow")}
          </p>
          <h1 className="text-3xl font-bold text-ink-900 sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-xl text-lg text-ink-700">{t("lead")}</p>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
            <ContactDetails />
            <div className="rounded-card bg-white p-6 shadow-card sm:p-8">
              <p className="mb-4 text-lg font-semibold text-ink-900">
                {t("formTitle")}
              </p>
              <LeadForm />
            </div>
          </div>
        </Container>
      </Section>

      <JsonLd
        data={[
          breadcrumbSchema(locale, crumbs),
          accountingServiceSchema(locale),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: localizedUrl(locale, "/contact"),
          },
        ]}
      />
    </>
  );
}
