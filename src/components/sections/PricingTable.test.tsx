import { describe, expect, it } from "bun:test";
import { screen } from "@testing-library/react";
import { renderWithIntl } from "@/test/render";
import { PricingTable } from "./PricingTable";

describe("PricingTable", () => {
  it("renders all 3 plan names", () => {
    renderWithIntl(<PricingTable />);
    expect(screen.getByText("เริ่มต้น")).toBeInTheDocument();
    expect(screen.getByText("ธุรกิจ")).toBeInTheDocument();
    expect(screen.getByText("ครบวงจร")).toBeInTheDocument();
  });

  it("marks the highlighted plan with the badge", () => {
    renderWithIntl(<PricingTable />);
    expect(screen.getByText("ยอดนิยม")).toBeInTheDocument();
  });

  it("every plan links to /contact", () => {
    const { container } = renderWithIntl(<PricingTable />);
    const ctas = container.querySelectorAll('a[href="/contact"]');
    expect(ctas.length).toBe(3);
  });
});
