import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { business } from "@/config/business";
import { serviceSlugs } from "@/config/services";
import { Container } from "@/components/ui/Container";

export async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const nav = await getTranslations({ locale, namespace: "nav" });
  const services = await getTranslations({ locale, namespace: "services.catalog" });

  const addr = business.address;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-100 bg-ink-50">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-extrabold text-ink-900">
              {business.legalName[locale]}
            </p>
            <p className="mt-3 text-sm text-ink-700">{t("tagline")}</p>
            <p className="mt-4 text-sm text-ink-700">
              {addr.streetAddress[locale]}
              <br />
              {addr.addressLocality[locale]} {addr.addressRegion[locale]}{" "}
              {addr.postalCode}
            </p>
          </div>

          <nav aria-label={t("servicesTitle")}>
            <p className="text-sm font-semibold text-ink-900">
              {t("servicesTitle")}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {serviceSlugs.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="text-ink-700 hover:text-brand-700"
                  >
                    {services(`${slug}.name`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("companyTitle")}>
            <p className="text-sm font-semibold text-ink-900">
              {t("companyTitle")}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {(["about", "pricing", "blog", "contact"] as const).map((key) => (
                <li key={key}>
                  <Link
                    href={key === "about" ? "/about" : `/${key}`}
                    className="text-ink-700 hover:text-brand-700"
                  >
                    {nav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-ink-900">
              {t("contactTitle")}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink-700">
              <li>
                <a href={`tel:${business.phone}`} className="hover:text-brand-700">
                  {business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${business.email}`}
                  data-analytics="click_email"
                  className="hover:text-brand-700"
                >
                  {business.email}
                </a>
              </li>
              <li>
                <a
                  href={business.lineUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-700"
                >
                  LINE {business.lineId}
                </a>
              </li>
              <li>
                <a
                  href={business.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-700"
                >
                  Facebook
                </a>
              </li>
              <li className="pt-1 text-ink-500">{t("hours")}</li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-ink-200 pt-6 text-xs text-ink-500">
          © {year} {business.legalName[locale]}. {t("rights")}.
        </p>
      </Container>
    </footer>
  );
}
