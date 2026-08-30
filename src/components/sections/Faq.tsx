import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/icons/Icon";

export type FaqItem = { question: string; answer: string };

export function useFaqItems(namespace = "home.faq"): FaqItem[] {
  const t = useTranslations(namespace);
  return t.raw("items") as FaqItem[];
}

export function Faq({ namespace = "home.faq" }: { namespace?: string }) {
  const t = useTranslations(namespace);
  const items = t.raw("items") as FaqItem[];

  return (
    <Section tone="muted" id="faq">
      <Container size="narrow">
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <div className="divide-y divide-ink-200 overflow-hidden rounded-card border border-ink-200 bg-white">
          {items.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-semibold text-ink-900 transition-colors hover:bg-brand-50 [&::-webkit-details-marker]:hidden">
                {item.question}
                <Icon
                  name="plus"
                  size={18}
                  className="shrink-0 text-brand-700 transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="px-6 pb-5 text-sm text-ink-700">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}
