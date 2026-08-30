import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["th", "en"],
  defaultLocale: "th",
  // Thai (default) is served without a prefix ("/"), English at "/en".
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
