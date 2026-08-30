import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/icons/Icon";
import { business } from "@/config/business";

export function Hero() {
  const t = useTranslations("home.hero");
  const years = new Date().getFullYear() - business.foundingYear;

  const trust = [
    t("trust.experience", { years }),
    t("trust.clients", { clients: business.clientsServed }),
    t("trust.registered"),
    t("trust.response"),
  ];

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-brand-50 to-white">
      <div
        aria-hidden
        className="bg-dotted pointer-events-none absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(60%_60%_at_20%_10%,black,transparent)]"
      />
      <Container className="py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div className="reveal">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-brand-700 shadow-sm ring-1 ring-brand-100">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden />
              {t("badge")}
            </p>
            <h1 className="mt-5 text-[2.1rem] font-bold text-ink-900 sm:text-5xl lg:text-[3.4rem]">
              {t("title")}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-700">{t("subtitle")}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact" size="lg">
                {t("primaryCta")}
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
                {t("secondaryCta")} {business.phoneDisplay}
              </Button>
            </div>

            <ul className="mt-9 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {trust.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-ink-700"
                >
                  <Icon
                    name="check"
                    size={18}
                    className="mt-0.5 shrink-0 text-accent-600"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="reveal hidden lg:block">
            <div className="rounded-card border border-ink-100 bg-white p-6 shadow-lift">
              <p className="text-sm font-semibold text-ink-500">
                {business.shortName}
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-ink-50 p-4">
                  <p className="text-3xl font-bold text-brand-700">{years}+</p>
                  <p className="mt-1 text-xs leading-snug text-ink-500">
                    {t("statYears")}
                  </p>
                </div>
                <div className="rounded-xl bg-ink-50 p-4">
                  <p className="text-3xl font-bold text-brand-700">
                    {business.clientsServed}+
                  </p>
                  <p className="mt-1 text-xs leading-snug text-ink-500">
                    {t("statClients")}
                  </p>
                </div>
              </div>
              <div className="mt-5 space-y-2.5 border-t border-ink-100 pt-5">
                {trust.slice(2).map((item) => (
                  <p
                    key={item}
                    className="flex items-center gap-2 text-sm text-ink-700"
                  >
                    <Icon
                      name="shield"
                      size={16}
                      className="shrink-0 text-accent-600"
                    />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
