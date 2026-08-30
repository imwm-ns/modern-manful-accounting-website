"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { business } from "@/config/business";
import { cn } from "@/lib/cn";
import { Logo } from "./Logo";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/icons/Icon";

const NAV = [
  { href: "/services", key: "services" },
  { href: "/pricing", key: "pricing" },
  { href: "/about", key: "about" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export function SiteHeader({ locale: _locale }: { locale: Locale }) {
  const t = useTranslations("nav");
  const common = useTranslations("common");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((item) => {
            const activePath = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  activePath
                    ? "text-brand-700"
                    : "text-ink-700 hover:text-brand-700",
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LocaleSwitcher />
          <a
            href={business.lineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass("outline", "md")}
          >
            {common("chatLine")}
          </a>
          <Link href="/contact" className={buttonClass("primary", "md")}>
            {common("getQuote")}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-200 lg:hidden"
          aria-expanded={open}
          aria-label={open ? t("close") : t("menu")}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={20} />
        </button>
      </div>

      {open ? (
        <div className="border-t border-ink-100 bg-white lg:hidden">
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-6"
            aria-label="Mobile"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-ink-800 hover:bg-brand-50"
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-between">
              <LocaleSwitcher />
            </div>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className={buttonClass("primary", "lg", "mt-3 w-full")}
            >
              {common("getQuote")}
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
