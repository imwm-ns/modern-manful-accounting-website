import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildMetadata, localizedUrl } from "@/lib/seo";
import { articleSchema, breadcrumbSchema } from "@/lib/structured-data";
import { getAllSlugs, getPost } from "@/lib/blog";
import { mdxComponents } from "@/mdx-components";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Prose } from "@/components/ui/Prose";
import { LeadCta } from "@/components/sections/LeadCta";

export async function generateStaticParams() {
  return getAllSlugs();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);
  if (!post) return {};
  return buildMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.meta.title,
    description: post.meta.description,
    image: localizedUrl(locale, `/blog/${slug}/opengraph-image`),
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);
  if (!post) notFound();
  setRequestLocale(locale);

  const nav = await getTranslations({ locale, namespace: "nav" });
  const format = await getFormatter({ locale });
  const t = await getTranslations({ locale, namespace: "blog" });

  const { content } = await compileMDX({
    source: post.content,
    components: mdxComponents,
  });

  const crumbs = [
    { name: nav("home"), path: "/" },
    { name: nav("blog"), path: "/blog" },
    { name: post.meta.title, path: `/blog/${slug}` },
  ];

  return (
    <>
      <article>
        <Container size="narrow" className="py-12 sm:py-16">
          <Breadcrumbs items={crumbs} />
          <h1 className="mt-6 text-3xl font-bold text-ink-900 sm:text-4xl">
            {post.meta.title}
          </h1>
          <p className="mt-3 text-sm text-ink-500">
            {format.dateTime(new Date(post.meta.date), {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}{" "}
            · {t("readTime", { minutes: post.meta.readingMinutes })}
          </p>
          <Prose className="mt-8">{content}</Prose>
        </Container>
      </article>

      <LeadCta />

      <JsonLd
        data={[
          breadcrumbSchema(locale, crumbs),
          articleSchema(locale, {
            title: post.meta.title,
            description: post.meta.description,
            path: `/blog/${slug}`,
            datePublished: post.meta.date,
          }),
        ]}
      />
    </>
  );
}
