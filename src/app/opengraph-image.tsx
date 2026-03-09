import { ImageResponse } from "next/og";

export const alt = "VARITE - Enterprise Technology Consulting & Staffing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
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
          background: "linear-gradient(135deg, #0F1B2D 0%, #1B2E4B 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Grid pattern overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.03,
            display: "flex",
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Red triangle accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: 300,
            height: 300,
            display: "flex",
            background: "linear-gradient(225deg, rgba(220,53,69,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            marginBottom: "40px",
          }}
        >
          <span
            style={{
              fontSize: "56px",
              fontWeight: 700,
              color: "#F9FAFB",
              letterSpacing: "-1px",
            }}
          >
            VARIT
          </span>
          <span
            style={{
              fontSize: "56px",
              fontWeight: 700,
              color: "#DC3545",
              letterSpacing: "-1px",
            }}
          >
            E
          </span>
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: "48px",
            fontWeight: 700,
            color: "#F9FAFB",
            lineHeight: 1.15,
            maxWidth: "800px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>Enterprise Technology</span>
          <span style={{ color: "#DC3545" }}>Consulting & Staffing</span>
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: "22px",
            color: "#94A3B8",
            marginTop: "24px",
            maxWidth: "700px",
            lineHeight: 1.5,
            display: "flex",
          }}
        >
          Fortune 1000 trusted. 25+ years. 350+ consultants. Global delivery.
        </div>

        {/* Bottom bar */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "80px",
            display: "flex",
            alignItems: "center",
            gap: "24px",
            fontSize: "16px",
            color: "#64748B",
          }}
        >
          <span>varite.com</span>
          <span>|</span>
          <span>San Jose • London • Toronto • Dubai • India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
