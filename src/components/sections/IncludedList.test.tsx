import { describe, expect, it } from "bun:test";
import { renderWithIntl } from "@/test/render";
import { IncludedList } from "./IncludedList";

describe("IncludedList", () => {
  it("renders one row per `included` item (5) for a service", () => {
    const { container } = renderWithIntl(<IncludedList slug="monthly-bookkeeping" />);
    expect(container.querySelectorAll("li").length).toBe(5);
  });
});
