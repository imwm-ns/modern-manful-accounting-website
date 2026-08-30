import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/icons/Icon";
import type { ServiceSlug } from "@/config/services";

export function IncludedList({ slug }: { slug: ServiceSlug }) {
  const t = useTranslations(`services.detail.${slug}`);
  const items = t.raw("included") as string[];

  return (
    <Section tone="muted">
      <Container size="narrow">
        <SectionHeading title={t("includedTitle")} align="left" />
        <ul className="grid gap-3 sm:grid-cols-2">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-card bg-white p-4 shadow-card"
            >
              <Icon
                name="check"
                size={20}
                className="mt-0.5 shrink-0 text-accent-600"
              />
              <span className="text-sm text-ink-700">{item}</span>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
