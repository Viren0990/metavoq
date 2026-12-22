"use client";

import { useState } from "react";
import { AI_DEMO } from "@/lib/content/aiDemo";

/** The "Connected to Metavoq" chat demo, same as on the homepage. */
export default function AiDemo() {
  const [i, setI] = useState(0);
  const cur = AI_DEMO[i];
  return (
    <div style={{ maxWidth: "920px", margin: "0 auto", border: "1px solid rgba(28, 24, 19,.14)", borderRadius: "6px", background: "rgba(255, 253, 248,.92)" }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "16px 24px", borderBottom: "1px solid rgba(28, 24, 19,.1)" }}>
        <span style={{ fontFamily: "var(--font-michroma), sans-serif", fontSize: "12px", letterSpacing: ".14em" }}>METAVOQ AI</span>
        <span style={{ fontSize: "11px", letterSpacing: ".18em", textTransform: "uppercase", color: "#665E52" }}><span className="mv-pulse" style={{ color: "var(--mv-gold)" }}>●</span>  Connected to Metavoq</span>
      </div>
      <div aria-live="polite" style={{ padding: "clamp(24px, 3vw, 40px)" }}>
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <div style={{ maxWidth: "80%", padding: "14px 20px", borderRadius: "18px 18px 4px 18px", background: "rgba(28, 24, 19,.07)", fontSize: "16px", lineHeight: "1.5" }}>{cur.q}</div>
        </div>
        <div style={{ display: "flex", gap: "16px", marginTop: "28px", alignItems: "flex-start" }}>
          <div aria-hidden="true" style={{ flex: "none", width: "34px", height: "34px", border: "1px solid var(--mv-gold)", transform: "rotate(45deg)", margin: "4px" }} />
          <p style={{ margin: 0, fontSize: "16px", lineHeight: "1.7", color: "#2B2620", whiteSpace: "pre-line", minWidth: 0 }}>{cur.a}</p>
        </div>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", padding: "20px 24px", borderTop: "1px solid rgba(28, 24, 19,.1)" }}>
        {AI_DEMO.map((c, n) => {
          const sel = n === i;
          return (
            <button
              key={c.label}
              type="button"
              aria-pressed={sel}
              onClick={() => setI(n)}
              style={{
                minHeight: "44px", padding: "0 18px", borderRadius: "999px", font: "inherit", fontSize: "14px", cursor: "pointer", transition: "all .3s",
                ...(sel ? { background: "var(--mv-gold)", color: "#FFFDF8", border: "1px solid var(--mv-gold)" } : { background: "transparent", color: "#1C1813", border: "1px solid rgba(28, 24, 19,.22)" }),
              }}
            >
              {c.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
