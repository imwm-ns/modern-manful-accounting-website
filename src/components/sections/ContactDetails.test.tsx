import { describe, expect, it, mock } from "bun:test";

// Stub the map iframe — happy-dom would otherwise try to load its src.
mock.module("./MapEmbed", () => ({ MapEmbed: () => null }));

const { renderWithIntl } = await import("@/test/render");
const { ContactDetails } = await import("./ContactDetails");
const { business } = await import("@/config/business");

describe("ContactDetails", () => {
  it("links phone, LINE and email", () => {
    const { container } = renderWithIntl(<ContactDetails />);
    expect(
      container.querySelector(`a[href="tel:${business.phone}"]`),
    ).not.toBeNull();
    expect(
      container.querySelector(`a[href="${business.lineUrl}"]`),
    ).not.toBeNull();
    expect(
      container.querySelector(`a[href="mailto:${business.email}"]`),
    ).not.toBeNull();
  });

  it("tags the channels for analytics", () => {
    const { container } = renderWithIntl(<ContactDetails />);
    expect(
      container.querySelector('[data-analytics="click_phone"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('[data-analytics="click_line"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('[data-analytics="click_email"]'),
    ).not.toBeNull();
  });

  it("shows the office locality", () => {
    const { container } = renderWithIntl(<ContactDetails />);
    expect(container.textContent).toContain(business.address.addressLocality.th);
  });
});
