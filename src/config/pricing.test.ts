import { describe, expect, it } from "bun:test";
import {
  pricingPlanIds,
  pricingMonthly,
  pricingHighlighted,
  formatThb,
} from "./pricing";

describe("pricing config", () => {
  it("has 3 plans with strictly increasing prices", () => {
    const prices = pricingPlanIds.map((id) => pricingMonthly[id]);
    expect(prices.length).toBe(3);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
    expect(new Set(prices).size).toBe(3);
  });

  it("highlights a real plan", () => {
    expect(pricingPlanIds).toContain(pricingHighlighted);
  });

  it("formats THB with a grouped thousand and no decimals", () => {
    expect(formatThb(3500, "en")).toMatch(/3,500/);
    expect(formatThb(3500, "en")).not.toMatch(/\.00/);
  });
});
