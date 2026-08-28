import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0a0a0a",
          color: "#f7f7f8",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 160, lineHeight: 1, opacity: 0.5 }}>&rdquo;</div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 12 }}>
          {siteConfig.name}
        </div>
        <div
          style={{
            fontSize: 36,
            marginTop: 24,
            maxWidth: 900,
            lineHeight: 1.4,
            opacity: 0.8,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          {siteConfig.description}
        </div>
      </div>
    ),
    { ...size },
  );
}
