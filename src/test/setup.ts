import { GlobalRegistrator } from "@happy-dom/global-registrator";
import { afterEach, expect, mock } from "bun:test";
import { createElement, type ReactNode } from "react";

// Register the DOM BEFORE any @testing-library import — its `screen` helper binds
// to `document.body` at module-eval time and throws if the global is missing.
GlobalRegistrator.register({
  settings: {
    // Don't let happy-dom actually fetch <iframe>/<img> sources during tests.
    disableIframePageLoading: true,
    disableComputedStyleRendering: true,
  },
});

const { cleanup } = await import("@testing-library/react");
const matchers = await import("@testing-library/jest-dom/matchers");
expect.extend(matchers);

// `server-only` throws outside an RSC bundler condition — no-op it for tests.
mock.module("server-only", () => ({}));

// Stub next-intl's navigation wrappers so components render without routing context.
mock.module("@/i18n/navigation", () => {
  return {
    Link: ({ href, children, ...props }: Record<string, unknown>) =>
      createElement("a", { href, ...props }, children as ReactNode),
    redirect: () => undefined,
    usePathname: () => "/",
    useRouter: () => ({ push: () => {}, replace: () => {}, refresh: () => {} }),
    getPathname: ({ href }: { href: string }) => href,
  };
});

afterEach(() => {
  cleanup();
});
