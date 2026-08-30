import { describe, expect, it } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import th from "../../../messages/th.json";
import { MapEmbed } from "./MapEmbed";
import { business } from "@/config/business";

function markup() {
  return renderToStaticMarkup(
    <NextIntlClientProvider locale="th" messages={th}>
      <MapEmbed />
    </NextIntlClientProvider>,
  );
}

describe("MapEmbed", () => {
  it("renders a titled, lazy iframe at the geo coords", () => {
    const html = markup();
    expect(html).toMatch(/<iframe[^>]+title="[^"]+"/);
    expect(html).toContain('loading="lazy"');
    expect(html).toContain(String(business.geo.latitude));
  });

  it("offers a directions link", () => {
    expect(markup()).toContain("google.com/maps/search");
  });
});
