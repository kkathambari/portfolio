import { ImageResponse } from "next/og";

export const alt =
  "Kathambari Kathirvel — AI/ML Engineer | Final-Year Integrated M.Tech CSE";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  const tags = ["AIVA", "TestPilot AI", "ResearchScribe"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #eef2ff 0%, #f5f3ff 38%, #fdf2f8 72%, #ecfeff 100%)",
          position: "relative",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background:
                  "linear-gradient(135deg, #4f46e5 0%, #9333ea 55%, #ec4899 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: 24,
                fontWeight: 800,
              }}
            >
              KK
            </div>
            <div
              style={{
                fontSize: 26,
                fontWeight: 700,
                color: "#0f172a",
                display: "flex",
              }}
            >
              kathambari-portfolio.vercel.app
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.78)",
              border: "2px solid rgba(16,185,129,0.35)",
              color: "#047857",
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                background: "#10b981",
              }}
            />
            Open to AI/ML Roles
          </div>
        </div>

        {/* Center Hero */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            padding: "44px 48px",
            borderRadius: 36,
            background: "rgba(255,255,255,0.72)",
            border: "2px solid rgba(255,255,255,0.92)",
            boxShadow: "0 20px 60px rgba(79,70,229,0.16)",
          }}
        >
          <div
            style={{
              fontSize: 68,
              fontWeight: 900,
              color: "#0f172a",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Kathambari Kathirvel
          </div>

          <div
            style={{
              fontSize: 34,
              fontWeight: 700,
              color: "#4f46e5",
              lineHeight: 1.2,
            }}
          >
            AI/ML Engineer | Final-Year Integrated M.Tech CSE
          </div>

          <div style={{ display: "flex", gap: 16, marginTop: 12 }}>
            {tags.map((tag, idx) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "12px 26px",
                  borderRadius: 999,
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#ffffff",
                  background:
                    idx === 0
                      ? "linear-gradient(120deg, #4f46e5, #7c3aed)"
                      : idx === 1
                      ? "linear-gradient(120deg, #059669, #0891b2)"
                      : "linear-gradient(120deg, #9333ea, #ec4899)",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#475569",
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          <div>Bharathidasan University • CGPA 8.1/10</div>
          <div>Multi-Agent AI • Hybrid RAG • Research</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
