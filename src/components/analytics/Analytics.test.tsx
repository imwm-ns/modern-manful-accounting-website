import { describe, expect, it } from "bun:test";
import { render } from "@testing-library/react";
import { Analytics } from "./Analytics";

describe("Analytics", () => {
  it("renders nothing when NEXT_PUBLIC_GTM_ID is unset", () => {
    // test env has no NEXT_PUBLIC_GTM_ID
    const { container } = render(<Analytics />);
    expect(container.innerHTML).toBe("");
  });
});
