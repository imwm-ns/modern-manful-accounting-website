import { describe, expect, it } from "bun:test";
import { renderWithIntl } from "@/test/render";
import { TeamGrid } from "./TeamGrid";
import { ValueGrid } from "./ValueGrid";

describe("TeamGrid", () => {
  it("renders 3 members with names and roles", () => {
    const { container } = renderWithIntl(<TeamGrid />);
    const cards = container.querySelectorAll("li");
    expect(cards.length).toBe(3);
    expect(container.textContent).toContain("ผู้จัดการฝ่ายบัญชี");
  });
});

describe("ValueGrid", () => {
  it("renders 4 values", () => {
    const { container } = renderWithIntl(<ValueGrid />);
    expect(container.querySelectorAll("li").length).toBe(4);
  });
});
