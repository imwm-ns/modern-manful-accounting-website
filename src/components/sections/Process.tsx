import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeading } from "@/components/ui/Section";

type Step = { title: string; description: string };

export function Process() {
  const t = useTranslations("home.process");
  const steps = t.raw("steps") as Step[];

  return (
    <Section tone="white">
      <Container>
        <SectionHeading eyebrow={t("eyebrow")} title={t("title")} />
        <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <span
            aria-hidden
            className="absolute left-0 right-0 top-[1.125rem] hidden border-t border-dashed border-ink-200 lg:block"
          />
          {steps.map((step, i) => (
            <li key={step.title} className="reveal relative bg-white lg:pr-4">
              <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full border-2 border-brand-700 bg-white text-sm font-bold text-brand-700">
                {i + 1}
              </span>
              <p className="mt-4 font-semibold text-ink-900">{step.title}</p>
              <p className="mt-2 text-sm text-ink-700">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
