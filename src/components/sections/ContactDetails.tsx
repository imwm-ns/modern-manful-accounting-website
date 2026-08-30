import { useTranslations, useLocale } from "next-intl";
import { Icon, type IconName } from "@/components/icons/Icon";
import { business } from "@/config/business";
import type { Locale } from "@/i18n/routing";
import { MapEmbed } from "./MapEmbed";

function Row({
  icon,
  label,
  children,
}: {
  icon: IconName;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700">
        <Icon name={icon} size={18} />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
          {label}
        </p>
        <div className="text-sm text-ink-800">{children}</div>
      </div>
    </div>
  );
}

export function ContactDetails() {
  const t = useTranslations("contact");
  const locale = useLocale() as Locale;
  const addr = business.address;

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <p className="text-sm font-semibold text-ink-900">{t("channelsTitle")}</p>
        <Row icon="phone" label={t("phoneLabel")}>
          <a
            href={`tel:${business.phone}`}
            data-analytics="click_phone"
            className="hover:text-brand-700"
          >
            {business.phoneDisplay}
          </a>
        </Row>
        <Row icon="chat" label={t("lineLabel")}>
          <a
            href={business.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="click_line"
            className="hover:text-brand-700"
          >
            {business.lineId}
          </a>
        </Row>
        <Row icon="receipt" label={t("emailLabel")}>
          <a
            href={`mailto:${business.email}`}
            data-analytics="click_email"
            className="hover:text-brand-700"
          >
            {business.email}
          </a>
        </Row>
        <Row icon="building" label={t("addressLabel")}>
          {addr.streetAddress[locale]}
          <br />
          {addr.addressLocality[locale]} {addr.addressRegion[locale]}{" "}
          {addr.postalCode}
        </Row>
        <Row icon="shield" label={t("hoursLabel")}>
          {t("hoursValue")}
        </Row>
      </div>

      <MapEmbed />
    </div>
  );
}
