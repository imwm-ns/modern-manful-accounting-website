import { describe, expect, it } from "bun:test";
import { localizedPath, localizedUrl, buildMetadata } from "./seo";

describe("localizedPath", () => {
  it("returns bare path for the default locale (th)", () => {
    expect(localizedPath("th", "/")).toBe("/");
    expect(localizedPath("th", "/services/tax-filing")).toBe("/services/tax-filing");
  });

  it("prefixes /en for English", () => {
    expect(localizedPath("en", "/")).toBe("/en");
    expect(localizedPath("en", "/pricing")).toBe("/en/pricing");
  });

  it("strips a trailing slash", () => {
    expect(localizedPath("en", "/about/")).toBe("/en/about");
  });
});

describe("localizedUrl", () => {
  it("is an absolute URL", () => {
    expect(localizedUrl("th", "/contact")).toMatch(/^https?:\/\/.+\/contact$/);
  });
});

describe("buildMetadata", () => {
  const meta = buildMetadata({
    locale: "th",
    path: "/services",
    title: "บริการ",
    description: "รายละเอียด",
  });

  it("sets canonical to the localized path", () => {
    expect(meta.alternates?.canonical).toBe("/services");
  });

  it("emits th-TH, en-US and x-default hreflang alternates", () => {
    const langs = meta.alternates?.languages ?? {};
    expect(langs["th-TH"]).toBe("/services");
    expect(langs["en-US"]).toBe("/en/services");
    expect(langs["x-default"]).toBe("/services");
  });

  it("carries OpenGraph + Twitter titles", () => {
    expect(meta.openGraph?.title).toBe("บริการ");
    expect(meta.twitter?.title).toBe("บริการ");
  });

  it("marks noindex when asked", () => {
    const n = buildMetadata({
      locale: "en",
      path: "/thanks",
      title: "t",
      description: "d",
      noindex: true,
    });
    expect(n.robots).toEqual({ index: false, follow: true });
  });
});
