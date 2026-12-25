import { ImageResponse } from "next/og";

export const alt = "JSCR engineering research tools and scientific journal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "72px", background: "#fcfbf9", color: "#272522" }}>
      <div style={{ display: "flex", fontSize: 34, letterSpacing: 6, color: "#783a37", fontWeight: 700 }}>JSCR</div>
      <div style={{ display: "flex", marginTop: 24, maxWidth: 980, fontSize: 66, lineHeight: 1.08, fontWeight: 800 }}>Engineering Research Tools &amp; Scientific Articles</div>
      <div style={{ display: "flex", marginTop: 30, fontSize: 30, color: "#625e58" }}>CDP Calculator · Material Models · Graph Digitizer</div>
      <div style={{ display: "flex", marginTop: 52, fontSize: 25, color: "#803c39" }}>www.jscr.in</div>
    </div>,
    size,
  );
}
