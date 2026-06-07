import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Nikhil Singh — Automation & AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0a0a0a",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)",
          }}
        />

        {/* Label */}
        <div style={{ display: "flex", marginBottom: 24 }}>
          <span
            style={{
              fontSize: 13,
              fontFamily: "monospace",
              color: "#52525b",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            portfolio
          </span>
        </div>

        {/* Name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#e8e8e8",
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            marginBottom: 16,
          }}
        >
          Nikhil Singh
        </div>

        {/* Role */}
        <div
          style={{
            fontSize: 24,
            color: "#a1a1aa",
            letterSpacing: "-0.02em",
            marginBottom: 40,
          }}
        >
          Automation &amp; AI Engineer
        </div>

        {/* Tags */}
        <div style={{ display: "flex", gap: 12 }}>
          {["BrowserStack", "Python", "TypeScript", "Kubernetes", "148+ GitHub Stars"].map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: 13,
                fontFamily: "monospace",
                color: "#52525b",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 6,
                padding: "4px 10px",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Domain */}
        <div
          style={{
            position: "absolute",
            bottom: 60,
            right: 80,
            fontSize: 14,
            fontFamily: "monospace",
            color: "#22d3ee",
            letterSpacing: "-0.01em",
          }}
        >
          codewithnick.vercel.app
        </div>
      </div>
    ),
    { ...size }
  );
}
