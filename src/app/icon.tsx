import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 384,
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
