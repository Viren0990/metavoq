import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Simple branded OG card: ivory, ink, antique gold, hairlines. */
export function ogImage({ kicker, title, status }: { kicker: string; title: string; status?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FDFAF3", color: "#1C1813", padding: "64px 72px", border: "1px solid rgba(28, 24, 19,.12)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#80601F" }}>
          <span>{kicker}</span>
          {status ? <span style={{ fontSize: 18, padding: "8px 18px", borderRadius: 999, border: "1px solid #545B65", color: "#545B65" }}>{status}</span> : <span />}
        </div>
        <div style={{ display: "flex", fontSize: 68, lineHeight: 1.1, maxWidth: 1000, fontWeight: 600, letterSpacing: -1 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "1px solid rgba(28, 24, 19,.15)", paddingTop: 28 }}>
          <span style={{ fontSize: 44, letterSpacing: 10, fontWeight: 600 }}>METAVOQ</span>
          <span style={{ fontSize: 22, color: "#665E52" }}>metavoq.com</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
