import { describe, expect, it, beforeEach } from "bun:test";
import { track } from "./analytics";

describe("track", () => {
  beforeEach(() => {
    window.dataLayer = [];
  });

  it("pushes the event with params onto dataLayer", () => {
    track("click_phone", { page: "/x" });
    expect(window.dataLayer).toEqual([{ event: "click_phone", page: "/x" }]);
  });

  it("creates dataLayer if absent", () => {
    // @ts-expect-error — simulate missing dataLayer
    delete window.dataLayer;
    track("generate_lead");
    expect(window.dataLayer?.[0]).toEqual({ event: "generate_lead" });
  });
});
