import { ImageResponse } from "next/og";
import type { Locale } from "@/i18n/routing";
import { getPost } from "@/lib/blog";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = await getPost(locale, slug);
  const title = post?.meta.title ?? "Manfu Accounting";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fafaf9",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#c2410c",
              color: "white",
              fontSize: 34,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            M
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: "#1c1917" }}>
            {locale === "th" ? "หม่านฟู๋ การบัญชี" : "Manfu Accounting"}
          </div>
        </div>
        <div
          style={{
            fontSize: 60,
            fontWeight: 700,
            color: "#1c1917",
            lineHeight: 1.2,
          }}
        >
          {title}
        </div>
        <div style={{ fontSize: 28, color: "#78716c" }}>
          {locale === "th" ? "บทความบัญชีและภาษี" : "Accounting & tax articles"}
        </div>
      </div>
    ),
    size,
  );
}
