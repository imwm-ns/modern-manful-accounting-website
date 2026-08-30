import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Process } from "@/components/sections/Process";
import { Faq, type FaqItem } from "@/components/sections/Faq";
import { LeadCta } from "@/components/sections/LeadCta";
import { JsonLd } from "@/components/JsonLd";
import { faqPageSchema } from "@/lib/structured-data";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "home.faq" });
  const faqItems = t.raw("items") as FaqItem[];

  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <Process />
      <Faq />
      <LeadCta />
      <JsonLd data={faqPageSchema(faqItems)} />
    </>
  );
}
