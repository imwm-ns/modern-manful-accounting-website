import type { Metadata } from "next";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";
import { getAllPosts } from "@/lib/blog";
import { JsonLd } from "@/components/JsonLd";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "blog" });
  return buildMetadata({
    locale,
    path: "/blog",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "blog" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const format = await getFormatter({ locale });
  const posts = await getAllPosts(locale);

  const crumbs = [
    { name: nav("home"), path: "/" },
    { name: nav("blog"), path: "/blog" },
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
          <p className="mt-4 max-w-xl text-lg text-ink-700">{t("description")}</p>

          <ul className="mt-12 grid gap-6 sm:grid-cols-2">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-card border border-ink-100 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
                >
                  <p className="text-xs text-ink-500">
                    {format.dateTime(new Date(post.date), {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}{" "}
                    · {t("readTime", { minutes: post.readingMinutes })}
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-ink-900 group-hover:text-brand-700">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-ink-700">
                    {post.description}
                  </p>
                  <p className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-ink-100 px-2.5 py-0.5 text-xs text-ink-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <JsonLd
        data={[
          breadcrumbSchema(locale, crumbs),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            url: localizedUrl(locale, "/blog"),
            blogPost: posts.map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              datePublished: post.date,
              url: localizedUrl(locale, `/blog/${post.slug}`),
            })),
          },
        ]}
      />
    </>
  );
}
