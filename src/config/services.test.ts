import { describe, expect, it } from "bun:test";
import { serviceSlugs, serviceIcons } from "./services";

describe("service catalog", () => {
  it("has 7 slugs", () => {
    expect(serviceSlugs.length).toBe(7);
  });

  it("has a unique icon for every slug", () => {
    for (const slug of serviceSlugs) {
      expect(serviceIcons[slug]).toBeTruthy();
    }
    expect(new Set(serviceSlugs).size).toBe(serviceSlugs.length);
  });
});
