import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// `proxy.ts` was called `middleware.ts` up until Next.js 16.
export default createMiddleware(routing);

export const config = {
  // Match all pathnames except: API routes, Next internals, extension-bearing files,
  // and the root-level extensionless icon routes (which live at `app/icon.tsx`, not
  // under `[locale]`, so next-intl must not redirect `/icon` to `/en/icon`).
  // `opengraph-image` lives under `app/[locale]/` and DOES need locale handling.
  matcher: "/((?!api|_next|_vercel|icon|apple-icon|.*\\..*).*)",
};
