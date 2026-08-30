import { describe, expect, it } from "bun:test";
import { screen } from "@testing-library/react";
import { renderWithIntl } from "@/test/render";
import { ServiceHero } from "./ServiceHero";

const crumbs = [
  { name: "หน้าแรก", path: "/" },
  { name: "บริการ", path: "/services" },
  { name: "ยื่นภาษี", path: "/services/tax-filing" },
];

describe("ServiceHero", () => {
  it("renders the service title as the h1", () => {
    renderWithIntl(<ServiceHero slug="tax-filing" crumbs={crumbs} />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toContain("ยื่นภาษี");
  });

  it("renders a breadcrumb nav and a tel: CTA", () => {
    renderWithIntl(<ServiceHero slug="tax-filing" crumbs={crumbs} />);
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeInTheDocument();
    const tel = document.querySelector('a[href^="tel:"]');
    expect(tel).not.toBeNull();
  });
});
