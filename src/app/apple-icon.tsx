import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#f7f7f8",
          fontSize: 132,
          fontWeight: 700,
          lineHeight: 1,
          fontFamily: "Georgia, serif",
        }}
      >
        &rdquo;
      </div>
    ),
    { ...size },
  );
}
