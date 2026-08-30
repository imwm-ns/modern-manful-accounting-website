import type { ReactElement, ReactNode } from "react";
import { render, type RenderOptions } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import thMessages from "../../messages/th.json";
import enMessages from "../../messages/en.json";

const catalogs = { th: thMessages, en: enMessages } as const;

export function renderWithIntl(
  ui: ReactElement,
  { locale = "th", ...options }: RenderOptions & { locale?: "th" | "en" } = {},
) {
  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <NextIntlClientProvider locale={locale} messages={catalogs[locale]}>
        {children}
      </NextIntlClientProvider>
    );
  }
  return render(ui, { wrapper: Wrapper, ...options });
}

export * from "@testing-library/react";
