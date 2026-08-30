import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { business } from "@/config/business";
import { Icon } from "@/components/icons/Icon";

export async function MobileCtaBar({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-ink-200 bg-white shadow-[0_-4px_16px_rgba(28,25,23,0.06)] lg:hidden">
      <a
        href={`tel:${business.phone}`}
        data-analytics="click_phone"
        className="flex min-h-14 items-center justify-center gap-2 py-3.5 text-sm font-semibold text-brand-700"
      >
        <Icon name="phone" size={18} />
        {t("callNow")}
      </a>
      <a
        href={business.lineUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-analytics="click_line"
        className="flex min-h-14 items-center justify-center gap-2 bg-brand-700 py-3.5 text-sm font-semibold text-white"
      >
        <Icon name="chat" size={18} />
        {t("chatLine")}
      </a>
    </div>
  );
}
