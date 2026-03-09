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
          background: "#1B2E4B",
          borderRadius: "36px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          <span
            style={{
              fontSize: "80px",
              fontWeight: 700,
              color: "#F9FAFB",
              letterSpacing: "-2px",
            }}
          >
            V
          </span>
          <span
            style={{
              fontSize: "80px",
              fontWeight: 700,
              color: "#DC3545",
              letterSpacing: "-2px",
            }}
          >
            E
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
