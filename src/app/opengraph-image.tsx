import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Shafin Al Rahi, Logistics & Brand Management";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f2f0eb", color: "#0e0e0e", padding: 72 }}>
        <div style={{ fontSize: 22, letterSpacing: 3, textTransform: "uppercase" }}>Dhaka, Bangladesh · 23.81°N 90.41°E</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 0.86, letterSpacing: -6 }}>SHAFIN</div>
          <div style={{ fontSize: 150, fontWeight: 800, lineHeight: 0.86, letterSpacing: -6 }}>AL RAHI</div>
          <div style={{ width: 160, height: 8, background: "#ff4d00", marginTop: 36 }} />
        </div>
        <div style={{ fontSize: 24, letterSpacing: 3, textTransform: "uppercase" }}>Strategic Logistics & Brand Management</div>
      </div>
    ),
    size,
  );
}
