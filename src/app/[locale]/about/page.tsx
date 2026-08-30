import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { siteUrl } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Stat } from "@/components/ui/Stat";
import { Icon } from "@/components/icons/Icon";
import { ValueGrid } from "@/components/sections/ValueGrid";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { LeadCta } from "@/components/sections/LeadCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return buildMetadata({
    locale,
    path: "/about",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "about" });
  const nav = await getTranslations({ locale, namespace: "nav" });

  const crumbs = [
    { name: nav("home"), path: "/" },
    { name: nav("about"), path: "/about" },
  ];
  const story = t.raw("story") as string[];
  const stats = t.raw("stats") as { value: string; label: string }[];
  const credentials = t.raw("credentials") as string[];

  return (
    <>
      <Section tone="white">
        <Container size="narrow">
          <Breadcrumbs items={crumbs} />
          <p className="mb-3 mt-6 text-sm font-semibold uppercase tracking-wide text-brand-700">
            {t("eyebrow")}
          </p>
          <h1 className="text-3xl font-bold text-ink-900 sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-ink-700">{t("lead")}</p>
          <div className="mt-8 space-y-4 text-ink-700">
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">
            {t("statsTitle")}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} />
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <ValueGrid />
        </Container>
      </Section>

      <Section tone="muted">
        <Container>
          <TeamGrid />
        </Container>
      </Section>

      <Section tone="white">
        <Container size="narrow">
          <h2 className="text-2xl font-bold text-ink-900 sm:text-3xl">
            {t("credentialsTitle")}
          </h2>
          <ul className="mt-6 space-y-3">
            {credentials.map((c) => (
              <li key={c} className="flex items-start gap-2 text-ink-700">
                <Icon
                  name="shield"
                  size={18}
                  className="mt-0.5 shrink-0 text-accent-600"
                />
                {c}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <LeadCta />

      <JsonLd
        data={[
          breadcrumbSchema(locale, crumbs),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            url: `${siteUrl}${locale === "th" ? "" : "/en"}/about`,
            mainEntity: { "@id": `${siteUrl}/#organization` },
          },
        ]}
      />
    </>
  );
}
