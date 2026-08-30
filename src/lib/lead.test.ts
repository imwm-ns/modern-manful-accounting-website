import { describe, expect, it } from "bun:test";
import { leadSchema } from "./lead";

const valid = {
  name: "สมชาย ใจดี",
  phone: "081-234-5678",
  locale: "th" as const,
};

describe("leadSchema", () => {
  it("accepts a minimal valid lead", () => {
    const r = leadSchema.safeParse(valid);
    expect(r.success).toBe(true);
  });

  it("defaults optional fields", () => {
    const r = leadSchema.parse(valid);
    expect(r.businessType).toBe("");
    expect(r.message).toBe("");
    expect(r.company).toBe("");
  });

  it("rejects a short name", () => {
    expect(leadSchema.safeParse({ ...valid, name: "ก" }).success).toBe(false);
  });

  it("rejects letters in the phone", () => {
    expect(leadSchema.safeParse({ ...valid, phone: "call me" }).success).toBe(false);
  });

  it("still parses a filled honeypot (route drops it silently, not the schema)", () => {
    const r = leadSchema.safeParse({ ...valid, company: "bot" });
    expect(r.success).toBe(true);
    expect(r.success && r.data.company).toBe("bot");
  });

  it("rejects an unknown locale", () => {
    expect(leadSchema.safeParse({ ...valid, locale: "fr" }).success).toBe(false);
  });
});
