import { describe, expect, it } from "bun:test";
import {
  accountingServiceSchema,
  faqPageSchema,
  breadcrumbSchema,
  serviceSchema,
  itemListSchema,
  offerSchema,
  articleSchema,
} from "./structured-data";

describe("accountingServiceSchema", () => {
  const s = accountingServiceSchema("th") as Record<string, unknown>;

  it("is an AccountingService with a stable @id", () => {
    expect(s["@type"]).toBe("AccountingService");
    expect(String(s["@id"])).toMatch(/#business$/);
  });

  it("includes a postal address and geo", () => {
    expect((s.address as Record<string, unknown>)["@type"]).toBe("PostalAddress");
    expect((s.geo as Record<string, unknown>)["@type"]).toBe("GeoCoordinates");
  });
});

describe("faqPageSchema", () => {
  it("maps items to Question/Answer nodes", () => {
    const s = faqPageSchema([{ question: "q1", answer: "a1" }]) as Record<string, unknown>;
    expect(s["@type"]).toBe("FAQPage");
    const first = (s.mainEntity as Array<Record<string, unknown>>)[0];
    expect(first["@type"]).toBe("Question");
    expect((first.acceptedAnswer as Record<string, unknown>).text).toBe("a1");
  });
});

describe("breadcrumbSchema", () => {
  it("numbers positions from 1", () => {
    const s = breadcrumbSchema("en", [
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
    ]) as Record<string, unknown>;
    const items = s.itemListElement as Array<Record<string, unknown>>;
    expect(items[0].position).toBe(1);
    expect(items[1].position).toBe(2);
    expect(String(items[1].item)).toContain("/en/services");
  });
});

describe("serviceSchema", () => {
  it("links the provider by @id", () => {
    const s = serviceSchema("th", {
      name: "ยื่นภาษี",
      description: "d",
      path: "/services/tax-filing",
    }) as Record<string, unknown>;
    expect(s["@type"]).toBe("Service");
    expect((s.provider as Record<string, unknown>)["@id"]).toMatch(/#business$/);
  });
});

describe("itemListSchema", () => {
  it("numbers positions from 1 and builds absolute urls", () => {
    const s = itemListSchema("th", [
      { name: "A", path: "/services/a" },
      { name: "B", path: "/services/b" },
    ]) as Record<string, unknown>;
    const items = s.itemListElement as Array<Record<string, unknown>>;
    expect(items[0].position).toBe(1);
    expect(items[1].position).toBe(2);
    expect(String(items[1].url)).toMatch(/\/services\/b$/);
  });
});

describe("offerSchema", () => {
  it("reports low/high price and count", () => {
    const s = offerSchema("th", [
      { name: "s", price: 1500, path: "/pricing" },
      { name: "b", price: 3500, path: "/pricing" },
      { name: "c", price: 6500, path: "/pricing" },
    ]) as Record<string, unknown>;
    expect(s["@type"]).toBe("AggregateOffer");
    expect(s.lowPrice).toBe(1500);
    expect(s.highPrice).toBe(6500);
    expect(s.offerCount).toBe(3);
  });
});

describe("articleSchema", () => {
  it("is an Article and defaults dateModified to datePublished", () => {
    const s = articleSchema("en", {
      title: "t",
      description: "d",
      path: "/blog/x",
      datePublished: "2026-08-01",
    }) as Record<string, unknown>;
    expect(s["@type"]).toBe("Article");
    expect(s.dateModified).toBe("2026-08-01");
  });
});
