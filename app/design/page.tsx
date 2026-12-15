import Link from "next/link";
import WaitlistForm from "@/components/site/WaitlistForm";
import { CrossSell, JsonLd, SectionHead } from "@/components/site/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metavoq Design — Jewellery CAD Software (Coming Soon)",
  description:
    "Metavoq Design is jewellery CAD software made for jewellery: parametric ring sizing, stone and setting libraries, metal weight by alloy and purity, and designs that flow into your ERP catalogue. Join the waitlist.",
  path: "/design",
  keywords: ["jewellery CAD software", "jewelry CAD software", "ring design software", "jewellery design software India", "jewellery weight calculator CAD"],
});

const features = [
  { n: "D.01", title: "Parametric ring sizing and shanks", text: "Model rings, settings and collections in your sizes — change the size, the design follows." },
  { n: "D.02", title: "Stone and setting libraries", text: "Purpose-built libraries for stones and settings, made for jewellery rather than adapted to it." },
  { n: "D.03", title: "Weight estimates by metal and purity", text: "Know the metal weight in your chosen alloy before a single gram is cast." },
  { n: "D.04", title: "Designs that flow into your ERP catalogue", text: "Catalogue-ready designs move straight into Metavoq ERP, ready to stock, order and sell." },
];

export default function DesignPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Metavoq Design", path: "/design" }])} />

      <section className="mv-hero">
        <div className="mv-wrap mv-split" style={{ alignItems: "center" }}>
          <div style={{ flex: "1 1 480px" }}>
            <div className="mv-row" style={{ gap: "14px" }}>
              <span className="mv-eyebrow">03 — Metavoq Design</span>
              <span className="mv-badge mv-badge--soon">Coming soon</span>
            </div>
            <h1 className="mv-h1">Jewellery CAD that knows <span className="mv-gold">what it weighs.</span></h1>
            <p className="mv-lede">CAD and design software made for jewellery, not adapted to it. Model rings, settings and collections — and know the metal weight in your chosen alloy before a single gram is cast.</p>
            <div style={{ marginTop: "36px", maxWidth: "560px" }}><WaitlistForm id="wait-hero" /></div>
          </div>
          <div style={{ flex: "1 1 380px", display: "flex", justifyContent: "center" }}>
            <svg viewBox="0 0 440 400" role="img" aria-label="Wireframe drawing of a solitaire ring with dimension lines" style={{ width: "min(100%, 520px)", height: "auto" }}>
              <g fill="none" stroke="#545B65" strokeWidth=".8" opacity=".9">
                <ellipse cx="220" cy="250" rx="150" ry="58" />
                <ellipse cx="220" cy="250" rx="128" ry="46" />
                <ellipse cx="220" cy="268" rx="150" ry="58" opacity=".5" />
                <ellipse cx="220" cy="268" rx="128" ry="46" opacity=".35" />
                <path d="M70 250 L70 268 M370 250 L370 268" opacity=".6" />
                <path d="M92 250 Q100 300 220 314 Q340 300 348 250" strokeDasharray="2 4" opacity=".4" />
              </g>
              <g fill="none" strokeWidth="1" style={{ stroke: "var(--mv-gold)" }}>
                <path d="M196 196 L190 150 M244 196 L250 150 M206 198 L204 156 M234 198 L236 156" />
                <polygon points="176,150 264,150 252,132 188,132" fill="rgba(212,175,106,.08)" />
                <path d="M176 150 L220 196 L264 150 M188 132 L200 150 L212 132 L220 150 L228 132 L240 150 L252 132" strokeWidth=".7" />
                <polygon points="188,132 252,132 236,120 204,120" fill="rgba(212,175,106,.16)" />
              </g>
              <g stroke="rgba(22,19,15,.4)" strokeWidth=".6" fill="#665E52" fontSize="8" letterSpacing="1.5" style={{ fontFamily: "var(--font-michroma), sans-serif" }}>
                <path d="M70 352 L370 352 M70 346 L70 358 M370 346 L370 358" fill="none" />
                <text x="220" y="370" textAnchor="middle" stroke="none">Ø 17.30 mm · SIZE 14 IN</text>
                <path d="M290 120 L330 120 M290 196 L330 196 M318 120 L318 196" fill="none" />
                <text x="336" y="162" stroke="none">6.5 mm</text>
                <text x="40" y="96" stroke="none">PRONG ×4</text>
                <path d="M100 100 L190 146" fill="none" strokeDasharray="2 3" />
              </g>
            </svg>
          </div>
        </div>
      </section>

      <section className="mv-section mv-section--alt" style={{ borderTop: "none" }}>
        <div className="mv-wrap">
          <SectionHead eyebrow="What’s coming" title={<>Design it the way<br />it will be cast.</>} />
          <div className="mv-hairgrid mv-mt-l">
            {features.map((f) => (
              <div key={f.n}><div className="mv-num">{f.n}</div><h3 className="mv-h4" style={{ marginTop: "22px" }}>{f.title}</h3><p className="mv-small">{f.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mv-section">
        <div className="mv-wrap mv-split" style={{ alignItems: "center" }}>
          <SectionHead
            eyebrow="For design studios"
            title="From sketch to CAD to catalogue."
            lede="Metavoq Design is in development. Join the waitlist and we’ll invite you when early access opens."
          />
          <div>
            <WaitlistForm id="wait-footer" />
            <p className="mv-small mv-mt-s">Already running a shop? <Link className="mv-inline-link" href="/erp">Metavoq ERP</Link> is live today.</p>
          </div>
        </div>
      </section>

      <CrossSell current="design" title="Designs that flow into Metavoq ERP" />
    </>
  );
}
