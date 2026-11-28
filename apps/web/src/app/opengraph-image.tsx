import { ImageResponse } from "next/og";

/**
 * The picture shown when a DiffNexa link is shared (Reddit, WhatsApp, X,
 * LinkedIn, Slack). Without one, shared links appear as bare text, which gets
 * far fewer clicks. Drawn from the same colours and glyph as the site icon,
 * and states only what the product does.
 */
export const alt = "DiffNexa — compare documents and web pages and see exactly what changed";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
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
          background: "#f4f6f8",
          color: "#14202c",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          <div
            style={{
              width: "112px",
              height: "112px",
              borderRadius: "22px",
              background: "#14202c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <div style={{ width: "30px", height: "64px", borderRadius: "5px", background: "rgba(255,255,255,0.55)" }} />
            <div
              style={{
                width: "30px",
                height: "64px",
                borderRadius: "5px",
                background: "#ffffff",
                display: "flex",
                flexDirection: "column",
                padding: "12px 6px",
                gap: "8px",
              }}
            >
              <div style={{ height: "6px", borderRadius: "3px", background: "#12557f" }} />
              <div style={{ height: "6px", borderRadius: "3px", background: "#1b6b3a" }} />
              <div style={{ width: "10px", height: "6px", borderRadius: "3px", background: "#a4262c" }} />
            </div>
          </div>
          <div style={{ fontSize: "72px", fontWeight: 700, letterSpacing: "-1px" }}>DiffNexa</div>
        </div>
        <div style={{ marginTop: "48px", fontSize: "60px", fontWeight: 700, color: "#12557f" }}>Know What Changed.</div>
        <div style={{ marginTop: "20px", fontSize: "34px", color: "#4a5a6a", lineHeight: 1.35 }}>
          Compare PDF, Word and Excel files, or check a web page against a saved baseline — every change with evidence.
        </div>
      </div>
    ),
    size,
  );
}
