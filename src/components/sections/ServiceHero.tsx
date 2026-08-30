import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons/Icon";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { serviceIcons, type ServiceSlug } from "@/config/services";
import { business } from "@/config/business";

export function ServiceHero({
  slug,
  crumbs,
}: {
  slug: ServiceSlug;
  crumbs: Crumb[];
}) {
  const t = useTranslations(`services.detail.${slug}`);
  const common = useTranslations("common");

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 to-white">
      <div
        aria-hidden
        className="bg-dotted pointer-events-none absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(60%_60%_at_15%_0%,black,transparent)]"
      />
      <Container className="py-12 sm:py-16 lg:py-20">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6 max-w-2xl">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white text-brand-700 shadow-sm ring-1 ring-brand-100">
            <Icon name={serviceIcons[slug]} size={24} />
          </span>
          <h1 className="mt-5 text-3xl font-bold text-ink-900 sm:text-4xl lg:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 text-lg text-ink-700">{t("intro")}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              {common("getQuote")}
              <Icon name="arrow-right" size={18} />
            </Button>
            <Button
              href={`tel:${business.phone}`}
              external
              variant="outline"
              size="lg"
              data-analytics="click_phone"
            >
              <Icon name="phone" size={18} />
              {business.phoneDisplay}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
