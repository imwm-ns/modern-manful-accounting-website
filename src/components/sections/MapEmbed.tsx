import { useTranslations } from "next-intl";
import { business } from "@/config/business";

export function MapEmbed() {
  const t = useTranslations("contact");
  const { latitude, longitude } = business.geo;

  return (
    <div>
      <p className="text-sm font-semibold text-ink-900">{t("mapTitle")}</p>
      <iframe
        title={t("mapTitle")}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="mt-2 h-72 w-full rounded-card border border-ink-200"
        src={`https://www.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block text-sm font-semibold text-brand-700 hover:text-brand-800"
      >
        {t("directions")} →
      </a>
    </div>
  );
}
