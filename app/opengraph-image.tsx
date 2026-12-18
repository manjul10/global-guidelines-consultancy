import { ImageResponse } from "next/og";

// Picture shown when a page is shared on Facebook, WhatsApp, LinkedIn, X etc.
export const alt = "Global Guidelines Consultancy: from Nepal to world universities";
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
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0F2C59 0%, #061529 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 40, fontWeight: 800, letterSpacing: 1 }}>GLOBAL GUIDELINES</div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#ef4444", letterSpacing: 4, marginTop: 6 }}>
            CONSULTANCY &amp; VISA SERVICES
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.05 }}>From Nepal to</div>
          <div style={{ fontSize: 76, fontWeight: 900, lineHeight: 1.05, color: "#ef4444" }}>World Universities</div>
          <div style={{ fontSize: 30, color: "#cbd5e1", marginTop: 24 }}>
            Admissions · Student visas · IELTS &amp; PTE prep · USA, UK, Australia, NZ, Canada, Europe
          </div>
        </div>
        <div style={{ fontSize: 26, color: "#94a3b8" }}>Putalisadak, Kathmandu · 01-4525327</div>
      </div>
    ),
    size
  );
}
