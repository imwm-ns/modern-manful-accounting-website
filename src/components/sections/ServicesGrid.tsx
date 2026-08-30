import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/icons/Icon";
import { ServiceCardGrid } from "./ServiceCardGrid";

export function ServicesGrid() {
  const t = useTranslations("home.services");

  return (
    <Section tone="muted" id="services">
      <Container>
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />
        <ServiceCardGrid />
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            {t("viewAll")}
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
