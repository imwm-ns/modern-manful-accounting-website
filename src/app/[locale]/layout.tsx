import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { IBM_Plex_Sans_Thai, IBM_Plex_Sans } from "next/font/google";
import { routing, type Locale } from "@/i18n/routing";
import { siteUrl } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import {
  accountingServiceSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/structured-data";
import { JsonLd } from "@/components/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileCtaBar } from "@/components/layout/MobileCtaBar";
import { Analytics } from "@/components/analytics/Analytics";
import { AnalyticsDelegate } from "@/components/analytics/AnalyticsDelegate";
import "../globals.css";

const thai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});

const latin = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-latin",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.meta" });

  return {
    ...buildMetadata({
      locale,
      path: "/",
      title: t("title"),
      description: t("description"),
    }),
    title: {
      default: t("title"),
      template: `%s · ${locale === "th" ? "หม่านฟู๋ การบัญชี" : "Manfu Accounting"}`,
    },
    metadataBase: new URL(siteUrl),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <html lang={locale} className={`${thai.variable} ${latin.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white text-ink-900">
        <NextIntlClientProvider>
          <a
            href="#main"
            className="sr-only rounded bg-brand-700 px-4 py-2 text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
          >
            {t("skipToContent")}
          </a>
          <SiteHeader locale={locale} />
          <main id="main" className="flex-1 pb-14 lg:pb-0">
            {children}
          </main>
          <SiteFooter locale={locale} />
          <MobileCtaBar locale={locale} />
          <AnalyticsDelegate />
        </NextIntlClientProvider>
        <Analytics />
        <JsonLd
          data={[
            organizationSchema(locale),
            websiteSchema(locale),
            accountingServiceSchema(locale),
          ]}
        />
      </body>
    </html>
  );
}
