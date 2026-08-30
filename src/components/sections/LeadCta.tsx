import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Icon } from "@/components/icons/Icon";
import { LeadForm } from "./LeadForm";
import { business } from "@/config/business";

export function LeadCta() {
  const t = useTranslations("home.cta");

  return (
    <Section tone="brand" id="quote">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="reveal">
            <h2 className="text-3xl font-bold text-ink-900 sm:text-4xl">
              {t("title")}
            </h2>
            <p className="mt-4 text-lg text-ink-700">{t("description")}</p>

            <div className="mt-8 space-y-3">
              <a
                href={`tel:${business.phone}`}
                data-analytics="click_phone"
                className="flex items-center gap-3 rounded-field bg-white px-4 py-3 text-sm font-medium text-ink-900 shadow-sm transition-colors hover:text-brand-700"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon name="phone" size={18} />
                </span>
                {business.phoneDisplay}
              </a>
              <a
                href={business.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics="click_line"
                className="flex items-center gap-3 rounded-field bg-white px-4 py-3 text-sm font-medium text-ink-900 shadow-sm transition-colors hover:text-brand-700"
              >
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon name="chat" size={18} />
                </span>
                LINE {business.lineId}
              </a>
            </div>
          </div>

          <div className="reveal rounded-card bg-white p-6 shadow-card sm:p-8">
            <LeadForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
