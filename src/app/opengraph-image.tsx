import { ImageResponse } from "next/og";

export const alt =
  "HARI.DEV — Harikrishnan V, AI/ML Enthusiast and Full Stack Developer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 72px",
          backgroundColor: "#09090B",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(196,243,107,0.20), transparent 42%), radial-gradient(circle at 8% 100%, rgba(196,243,107,0.08), transparent 40%), linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 72px 72px, 72px 72px",
          color: "#F4F4F5",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Geometric accent */}
        <div
          style={{
            position: "absolute",
            right: "-70px",
            top: "-90px",
            width: "430px",
            height: "430px",
            borderRadius: "9999px",
            border: "1px solid rgba(255,255,255,0.10)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "40px",
            top: "-10px",
            width: "260px",
            height: "260px",
            borderRadius: "9999px",
            border: "1px dashed rgba(196,243,107,0.28)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "250px",
            top: "150px",
            width: "20px",
            height: "20px",
            borderRadius: "9999px",
            backgroundColor: "#C4F36B",
            display: "flex",
          }}
        />

        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                borderRadius: "4px",
                backgroundColor: "#C4F36B",
                display: "flex",
              }}
            />
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: "26px",
                fontWeight: 700,
                letterSpacing: "3px",
              }}
            >
              <span>HARI</span>
              <span style={{ color: "#C4F36B" }}>.</span>
              <span>DEV</span>
            </div>
          </div>
          <div
            style={{
              fontSize: "18px",
              letterSpacing: "2px",
              color: "#A1A1AA",
            }}
          >
            github.com/harikrish-8
          </div>
        </div>

        {/* Main copy */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "20px",
              letterSpacing: "5px",
              color: "#C4F36B",
              marginBottom: "22px",
            }}
          >
            HELLO, WORLD! I&apos;M
          </div>
          <div
            style={{
              fontSize: "92px",
              fontWeight: 800,
              letterSpacing: "-4px",
              lineHeight: 1,
              marginBottom: "26px",
            }}
          >
            HARIKRISHNAN V.
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "46px",
              fontWeight: 600,
              letterSpacing: "-1.6px",
              lineHeight: 1.16,
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: "14px" }}>
              <span>Building</span>
              <span style={{ color: "#C4F36B" }}>Ideas.</span>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "14px" }}>
              <span>Engineering</span>
              <span style={{ color: "#C4F36B" }}>Possibilities.</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "20px",
              color: "#D4D4D8",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#C4F36B",
                display: "flex",
              }}
            />
            AI/ML Enthusiast · Full Stack Developer
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "9999px",
              border: "1px solid rgba(255,255,255,0.12)",
              padding: "10px 22px",
              fontSize: "17px",
              letterSpacing: "2px",
              color: "#A1A1AA",
            }}
          >
            PERSONAL PORTFOLIO
          </div>
        </div>
      </div>
    ),
    size,
  );
}
