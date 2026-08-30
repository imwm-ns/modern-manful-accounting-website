import { describe, expect, it, beforeEach } from "bun:test";
import { render } from "@testing-library/react";
import { AnalyticsDelegate } from "./AnalyticsDelegate";

describe("AnalyticsDelegate", () => {
  beforeEach(() => {
    window.dataLayer = [];
  });

  it("fires a conversion event when a [data-analytics] link is clicked", () => {
    const { container } = render(
      <div>
        <AnalyticsDelegate />
        <a href="#" data-analytics="click_line">
          line
        </a>
      </div>,
    );
    container.querySelector<HTMLAnchorElement>("a")!.click();
    expect(window.dataLayer).toEqual([{ event: "click_line" }]);
  });

  it("ignores clicks without a tracked data-analytics value", () => {
    const { container } = render(
      <div>
        <AnalyticsDelegate />
        <a href="#" data-analytics="something-else">
          x
        </a>
      </div>,
    );
    container.querySelector<HTMLAnchorElement>("a")!.click();
    expect(window.dataLayer).toEqual([]);
  });
});
