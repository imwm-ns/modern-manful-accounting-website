import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/icons/Icon";
import { serviceSlugs, serviceIcons } from "@/config/services";

/** The 7-service card grid. Shared by the home `ServicesGrid` and `/services`. */
export function ServiceCardGrid() {
  const c = useTranslations("services.catalog");

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {serviceSlugs.map((slug) => (
        <li key={slug} className="reveal">
          <Link
            href={`/services/${slug}`}
            className="group flex h-full flex-col rounded-card border border-ink-100 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lift"
          >
            <span className="flex items-center justify-between">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Icon name={serviceIcons[slug]} size={22} />
              </span>
              <Icon
                name="arrow-right"
                size={18}
                className="text-ink-300 transition-all group-hover:translate-x-0.5 group-hover:text-brand-700"
              />
            </span>
            <span className="mt-4 text-lg font-semibold text-ink-900 group-hover:text-brand-700">
              {c(`${slug}.name`)}
            </span>
            <span className="mt-2 text-sm text-ink-700">
              {c(`${slug}.summary`)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
