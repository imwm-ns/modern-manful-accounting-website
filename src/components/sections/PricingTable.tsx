import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/icons/Icon";
import { cn } from "@/lib/cn";
import { buttonClass } from "@/components/ui/Button";
import {
  pricingPlanIds,
  pricingMonthly,
  pricingHighlighted,
  formatThb,
} from "@/config/pricing";
import type { Locale } from "@/i18n/routing";

export function PricingTable() {
  const t = useTranslations("pricing");
  const locale = useLocale() as Locale;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {pricingPlanIds.map((id) => {
        const highlighted = id === pricingHighlighted;
        const features = t.raw(`plans.${id}.features`) as string[];
        return (
          <div
            key={id}
            className={cn(
              "flex flex-col rounded-card border bg-white p-6 sm:p-8",
              highlighted
                ? "border-brand-300 shadow-lift ring-1 ring-brand-200"
                : "border-ink-100 shadow-card",
            )}
          >
            {highlighted ? (
              <span className="mb-4 inline-flex w-fit rounded-full bg-brand-700 px-3 py-1 text-xs font-semibold text-white">
                {t("highlightBadge")}
              </span>
            ) : null}
            <p className="text-lg font-bold text-ink-900">
              {t(`plans.${id}.name`)}
            </p>
            <p className="mt-1 text-sm text-ink-500">
              {t(`plans.${id}.tagline`)}
            </p>
            <p className="mt-5 flex items-baseline gap-1">
              <span className="text-3xl font-bold text-brand-700">
                {formatThb(pricingMonthly[id], locale)}
              </span>
              <span className="text-sm text-ink-500">{t("perMonth")}</span>
            </p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-ink-700">
                  <Icon
                    name="check"
                    size={18}
                    className="mt-0.5 shrink-0 text-accent-600"
                  />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/contact"
              className={buttonClass(
                highlighted ? "primary" : "outline",
                "md",
                "mt-8 w-full",
              )}
            >
              {t("cta")}
            </Link>
          </div>
        );
      })}
    </div>
  );
}
