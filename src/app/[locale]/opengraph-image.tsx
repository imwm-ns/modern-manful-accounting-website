import { ImageResponse } from "next/og";
import type { Locale } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const th = locale === "th";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
          background: "#fafaf9",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#c2410c",
              color: "white",
              fontSize: 44,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            M
          </div>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#1c1917" }}>
            {th ? "หม่านฟู๋ การบัญชี" : "Manfu Accounting"}
          </div>
        </div>
        <div style={{ fontSize: 34, color: "#44403c", maxWidth: 900 }}>
          {th
            ? "รับทำบัญชี ยื่นภาษี จดทะเบียนบริษัท ครบวงจร สมุทรปราการ"
            : "Full-service accounting, tax and company registration in Samut Prakan"}
        </div>
      </div>
    ),
    size,
  );
}
