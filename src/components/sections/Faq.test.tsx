import { describe, expect, it } from "bun:test";
import { screen } from "@testing-library/react";
import { renderWithIntl } from "@/test/render";
import { Faq } from "./Faq";

describe("Faq", () => {
  it("renders every FAQ question from the th catalog", () => {
    renderWithIntl(<Faq />);
    // th.json → home.faq.items[0].question
    expect(screen.getByText("ค่าบริการทำบัญชีคิดอย่างไร")).toBeInTheDocument();
    expect(document.querySelectorAll("details").length).toBe(4);
  });
});
