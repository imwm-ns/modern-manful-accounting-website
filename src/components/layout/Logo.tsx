import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";

export function Logo({ className }: { className?: string }) {
  const locale = useLocale();
  return (
    <Link
      href="/"
      className={className}
      aria-label={locale === "th" ? "หม่านฟู๋ การบัญชี หน้าแรก" : "Manfu Accounting home"}
    >
      <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-ink-900">
        <span
          aria-hidden
          className="grid h-8 w-8 place-items-center rounded-lg bg-brand-700 text-sm text-white"
        >
          M
        </span>
        <span>
          {locale === "th" ? "หม่านฟู๋" : "Manfu"}
          <span className="text-brand-700">
            {locale === "th" ? " การบัญชี" : " Accounting"}
          </span>
        </span>
      </span>
    </Link>
  );
}
