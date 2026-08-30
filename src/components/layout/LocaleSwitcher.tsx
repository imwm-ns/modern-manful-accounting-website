"use client";

import { useTransition } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const labels: Record<string, string> = { th: "ไทย", en: "EN" };

export function LocaleSwitcher({ className }: { className?: string }) {
  const active = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-ink-200 p-0.5 text-sm",
        className,
      )}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((locale) => (
        <button
          key={locale}
          type="button"
          aria-current={locale === active ? "true" : undefined}
          disabled={isPending}
          onClick={() =>
            startTransition(() => {
              router.replace(pathname, { locale });
            })
          }
          className={cn(
            "rounded-full px-3 py-1 font-medium transition-colors",
            locale === active
              ? "bg-brand-700 text-white"
              : "text-ink-700 hover:text-brand-700",
          )}
        >
          {labels[locale] ?? locale.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
