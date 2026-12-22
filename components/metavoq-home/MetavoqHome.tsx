"use client";

/**
 * METAVOQ — homepage
 * Ported from the Claude design canvas. Inline styles are kept 1:1 with the design;
 * the accent colour is the CSS variable --mv-gold (see metavoq-home.css).
 * Fonts come from next/font (see app/layout.tsx): --font-michroma (METAVOQ wordmark only), --font-display (Cormorant Garamond), --font-inter-tight.
 * Header and footer live in components/site and are rendered by the root layout.
 */

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { ClipboardCheck, FileText, Hammer, Receipt, ScanBarcode, ShoppingCart, Store, Users, type LucideIcon } from "lucide-react";
import WaitlistForm from "@/components/site/WaitlistForm";
import HomeHero from "./HomeHero";
import { CountUp, useReveal } from "./fx";
import { CONTACT } from "@/lib/site";
import { AI_DEMO as QA } from "@/lib/content/aiDemo";


const PRODUCTS = [
  {
    code: "MV / 01", num: "01", name: "Jewellery Software", tag: "Retailer & Wholesaler", status: "Live", live: true,
    kicker: "Jewellery ERP", href: "/", cta: "Explore the software",
    headline: "One software for your whole jewellery business.",
    desc: "Billing, stock, karigars and wholesale orders in one place, for retailers and wholesalers.",
    features: ["Digital wholesale store", "Billing & POS", "QR & barcode inventory", "Every metal, one catalogue", "Custom orders & karigars", "Customer CRM"],
  },
  {
    code: "MV / 02", num: "02", name: "Metavoq Design", tag: "CAD & design software", status: "Soon", live: false,
    kicker: "CAD & design", href: "/design", cta: "Explore Metavoq Design",
    headline: "Jewellery CAD that knows what it weighs.",
    desc: "Purpose-built modelling for rings, settings and collections, with metal weight estimated before casting and designs that flow into your catalogue.",
    features: ["Parametric ring sizing", "Stone & setting libraries", "Weight by alloy & purity", "Catalogue-ready renders"],
  },
  {
    code: "MV / 03", num: "03", name: "Metavoq AI", tag: "Trained for precious metal", status: "Soon", live: false,
    kicker: "Domain intelligence", href: "/ai", cta: "Explore Metavoq AI",
    headline: "Ask your business anything — in the language of the trade.",
    desc: "An AI trained specifically for precious metal and jewellery, connected to Metavoq so its answers come from your own stock, sales and karigars.",
    features: ["Understands purity & hallmarks", "Quotes with making & tax", "Karigar loss analysis", "Answers from your own data"],
  },
];

/** Stagger for `.mv-reveal` (read by metavoq-home.css). */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const MODULES: { code: string; name: string; desc: string; icon: LucideIcon; tint: string }[] = [
  { code: "M.01", name: "Billing & POS", desc: "Weight, purity, making charges and tax on one invoice.", icon: Receipt, tint: "linear-gradient(135deg,#E6C273,#9C7633)" },
  { code: "M.02", name: "GST & e-invoicing", desc: "Compliant invoices and e-invoices from the counter.", icon: FileText, tint: "linear-gradient(135deg,#34D399,#059669)" },
  { code: "M.03", name: "HUID & stock tracking", desc: "Every piece traced by tag, HUID and branch.", icon: ScanBarcode, tint: "linear-gradient(135deg,#60A5FA,#2563EB)" },
  { code: "M.04", name: "Karigar gold tracking", desc: "Issue, receive and reconcile every job and gram.", icon: Hammer, tint: "linear-gradient(135deg,#FB923C,#EA580C)" },
  { code: "M.05", name: "Custom orders", desc: "Bookings tracked from order to delivery.", icon: ClipboardCheck, tint: "linear-gradient(135deg,#FBBF24,#D97706)" },
  { code: "M.06", name: "Jewellery CRM", desc: "Customers, occasions and purchase history in one place.", icon: Users, tint: "linear-gradient(135deg,#F472B6,#DB2777)" },
  { code: "M.07", name: "Wholesale order app", desc: "Your B2B buyers order from your live catalogue.", icon: ShoppingCart, tint: "linear-gradient(135deg,#A78BFA,#7C3AED)" },
  { code: "M.08", name: "Marketplace", desc: "Your inventory online, priced at today’s rate.", icon: Store, tint: "linear-gradient(135deg,#2DD4BF,#0D9488)" },
];

const INDUSTRIES = [
  { n: "/01", name: "Manufacturers", desc: "Karigar networks, job work, casting and wastage control.", href: "/erp/karigar-tracking" },
  { n: "/02", name: "Wholesalers", desc: "Approvals, memos, metal accounts and B2B ordering.", href: "/erp/wholesale-app" },
  { n: "/03", name: "Retail showrooms", desc: "Billing, exchange, schemes and a storefront online.", href: "/erp/gst-billing" },
  { n: "/04", name: "Design studios", desc: "From sketch to CAD to catalogue — soon on Metavoq Design.", href: "/design" },
];

/** Solitaire ring wireframe; the gold and grey lines draw themselves in when revealed. */
function RingSketch({ style, label = true }: { style?: CSSProperties; label?: boolean }) {
  return (
    <svg viewBox="0 0 440 400" role={label ? "img" : undefined} aria-label={label ? "Wireframe drawing of a solitaire ring with dimension lines" : undefined} aria-hidden={label ? undefined : true} style={style}>
      <g fill="none" stroke="#545B65" strokeWidth=".8" opacity=".9">
        <ellipse className="mv-draw" pathLength={1} cx="220" cy="250" rx="150" ry="58"></ellipse>
        <ellipse className="mv-draw" pathLength={1} cx="220" cy="250" rx="128" ry="46"></ellipse>
        <ellipse className="mv-draw" pathLength={1} cx="220" cy="268" rx="150" ry="58" opacity=".5"></ellipse>
        <ellipse className="mv-draw" pathLength={1} cx="220" cy="268" rx="128" ry="46" opacity=".35"></ellipse>
        <path d="M70 250 L70 268 M370 250 L370 268" opacity=".6"></path>
        <path d="M92 250 Q100 300 220 314 Q340 300 348 250" strokeDasharray="2 4" opacity=".4"></path>
      </g>
      <g className="mv-float" fill="none" strokeWidth="1" style={{ stroke: "var(--mv-gold)" }}>
        <path className="mv-draw" pathLength={1} d="M196 196 L190 150 M244 196 L250 150 M206 198 L204 156 M234 198 L236 156"></path>
        <polygon className="mv-draw" pathLength={1} points="176,150 264,150 252,132 188,132" fill="rgba(230, 194, 115,.08)"></polygon>
        <path className="mv-draw" pathLength={1} d="M176 150 L220 196 L264 150 M188 132 L200 150 L212 132 L220 150 L228 132 L240 150 L252 132" strokeWidth=".7"></path>
        <polygon className="mv-draw" pathLength={1} points="188,132 252,132 236,120 204,120" fill="rgba(230, 194, 115,.16)"></polygon>
      </g>
      <g stroke="rgba(28, 24, 19,.4)" strokeWidth=".6" fill="#665E52" fontSize="8" letterSpacing="1.5" style={{ fontFamily: "var(--font-inter-tight), sans-serif" }}>
        <path d="M70 352 L370 352 M70 346 L70 358 M370 346 L370 358" fill="none"></path>
        <text x="220" y="370" textAnchor="middle" stroke="none">Ø 17.30 mm · SIZE 14 IN</text>
        <path d="M290 120 L330 120 M290 196 L330 196 M318 120 L318 196" fill="none"></path>
        <text x="336" y="162" stroke="none">6.5 mm</text>
        <text x="40" y="96" stroke="none">PRONG ×4</text>
        <path d="M100 100 L190 146" fill="none" strokeDasharray="2 3"></path>
      </g>
    </svg>
  );
}

const stages = [
  { n: "1", name: "Order booked", desc: "The customer picks a design, approximate weight and delivery date." },
  { n: "2", name: "Confirmed", desc: "Mark the order confirmed once the customer agrees." },
  { n: "3", name: "Assigned to karigars", desc: "Each item goes to a karigar — different items to different karigars." },
  { n: "4", name: "Due back", desc: "Set the date each piece is expected back. Revoke or reassign if plans change." },
  { n: "5", name: "Job cards & receipt", desc: "Download job cards for karigars and a professional order receipt for the customer." },
];

/** Phones/tablets show the platform products as an accordion (matches the 899px breakpoint in metavoq-home.css). */
const NARROW = "(max-width: 899px)";
const subscribeNarrow = (cb: () => void) => { const m = matchMedia(NARROW); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
const useNarrow = () => useSyncExternalStore(subscribeNarrow, () => matchMedia(NARROW).matches, () => false);

export default function MetavoqHome() {
  const [tab, setTab] = useState(0);
  // On phones every product starts closed; tapping one opens its details, tapping it again closes them.
  const [picked, setPicked] = useState(false);
  const narrow = useNarrow();
  const [prompt, setPrompt] = useState(0);
  const [typing, setTyping] = useState(false);
  const typingTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useReveal();
  useEffect(() => () => clearTimeout(typingTimer.current), []);
  const ask = (i: number) => {
    if (i === prompt) return;
    setPrompt(i);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTyping(true);
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => setTyping(false), 750);
  };

  const products = PRODUCTS.map((p, i) => {
    const sel = tab === i;
    const tabSel: CSSProperties = sel
      ? { background: "linear-gradient(90deg, rgba(230, 194, 115,.22), rgba(230, 194, 115,.04))", boxShadow: "inset 3px 0 0 var(--mv-gold)" }
      : { background: "transparent" };
    const badgeStyle: CSSProperties = p.live
      ? { color: "#FFFDF8", background: "var(--mv-gold)" }
      : { color: "#545B65", border: "1px solid rgba(84,91,101,.45)" };
    const pick = () => { if (picked && sel) setPicked(false); else { setTab(i); setPicked(true); } };
    return { ...p, selected: sel, expanded: narrow ? picked && sel : sel, pick, tabSel, badgeStyle };
  });
  const cur = products[tab];

  const prompts = QA.map((c, i) => {
    const sel = prompt === i;
    const chipSel: CSSProperties = sel
      ? { background: "var(--mv-gold)", color: "#FFFDF8", border: "1px solid var(--mv-gold)" }
      : { background: "transparent", color: "#1C1813", border: "1px solid rgba(28, 24, 19,.22)" };
    return { ...c, pick: () => ask(i), chipSel };
  });
  const ai = QA[prompt];

  return (
      <div style={{ background: "var(--mv-ivory)", color: "#1C1813", fontFamily: "var(--font-inter-tight), system-ui, sans-serif", fontWeight: "400", overflow: "hidden", minHeight: "100vh" }}>


        <HomeHero />

        <div className="mv-after-hero">
        {/* MARQUEE */}
        <div aria-hidden="true" style={{ borderBottom: "1px solid rgba(28, 24, 19,.08)", background: "#F6F0E3", overflow: "hidden", padding: "20px 0" }}>
          <div className="mv-marq" style={{ display: "flex", width: "max-content", gap: "56px", fontFamily: "var(--font-display), Georgia, serif", fontSize: "14px", letterSpacing: ".18em", color: "#665E52", whiteSpace: "nowrap" }}>
            <span>Au 999.9</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Au 916 · 22K</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Au 750 · 18K</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Ag 999</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Ag 925 Sterling</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Pt 950</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Pd 950</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>HUID</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>BIS Hallmark</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Tunch</span><span style={{ color: "var(--mv-gold)" }}>◆</span>
            <span>Au 999.9</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Au 916 · 22K</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Au 750 · 18K</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Ag 999</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Ag 925 Sterling</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Pt 950</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Pd 950</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>HUID</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>BIS Hallmark</span><span style={{ color: "var(--mv-gold)" }}>◆</span><span>Tunch</span><span style={{ color: "var(--mv-gold)" }}>◆</span>
          </div>
        </div>

        {/* PROOF */}
        <section aria-label="Metavoq in numbers" style={{ borderBottom: "1px solid rgba(28, 24, 19,.08)" }}>
          <div className="mv-proof" style={{ maxWidth: "1360px", margin: "0 auto", padding: "0 clamp(20px, 4vw, 56px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
            <div className="mv-reveal" style={{ padding: "44px 24px 40px 0", borderRight: "1px solid rgba(28, 24, 19,.1)" }}><div style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(36px, 4vw, 56px)", lineHeight: "1", color: "var(--mv-gold)" }}><CountUp value="25+" /></div><div style={{ marginTop: "14px", fontSize: "13px", letterSpacing: ".16em", textTransform: "uppercase", color: "#665E52" }}>Years in the trade</div></div>
            <div className="mv-reveal" style={{ ...delay(120), padding: "44px 24px 40px", borderRight: "1px solid rgba(28, 24, 19,.1)" }}><div style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(36px, 4vw, 56px)", lineHeight: "1", color: "#1C1813" }}><CountUp value="500+" /></div><div style={{ marginTop: "14px", fontSize: "13px", letterSpacing: ".16em", textTransform: "uppercase", color: "#665E52" }}>Jewellery shops powered</div></div>
            <div className="mv-reveal" style={{ ...delay(240), padding: "44px 24px 40px", borderRight: "1px solid rgba(28, 24, 19,.1)" }}><div style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(36px, 4vw, 56px)", lineHeight: "1", color: "#1C1813" }}><CountUp value="10M+" /></div><div style={{ marginTop: "14px", fontSize: "13px", letterSpacing: ".16em", textTransform: "uppercase", color: "#665E52" }}>Inventory items tracked</div></div>
            <div className="mv-reveal" style={{ ...delay(360), padding: "44px 24px 40px" }}><div style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(36px, 4vw, 56px)", lineHeight: "1", color: "#1C1813" }}><CountUp value="24/7" /></div><div style={{ marginTop: "14px", fontSize: "13px", letterSpacing: ".16em", textTransform: "uppercase", color: "#665E52" }}>Dedicated support</div></div>
          </div>
        </section>

        {/* PLATFORM EXPLORER */}
        <section id="platform" style={{ borderTop: "1px solid rgba(28, 24, 19,.08)", background: "#F6F0E3" }}>
          <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "clamp(80px, 10vw, 140px) clamp(20px, 4vw, 56px)" }}>
            <div className="mv-reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px" }}>
              <div>
                <div style={{ fontSize: "12px", letterSpacing: ".22em", textTransform: "uppercase", color: "var(--mv-gold)" }}>01 — The platform</div>
                <h2 style={{ margin: "24px 0 0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(28px, 3.6vw, 52px)", lineHeight: "1.15" }}>Three instruments.<br />One system.</h2>
              </div>
              <p style={{ margin: "0", maxWidth: "420px", fontSize: "16px", lineHeight: "1.65", color: "#665E52" }}>Each product stands alone. Together they share one ledger of metal, one catalogue of designs and one intelligence across your business.</p>
            </div>

            {/* data-picked, not a class: useReveal adds its own class to this element and a className change would drop it. */}
            <div className="mv-reveal mv-plat" data-picked={picked || undefined} style={{ display: "flex", flexWrap: "wrap", gap: "0", marginTop: "64px", border: "1px solid rgba(28, 24, 19,.12)", background: "rgba(255, 253, 248,.55)", boxShadow: "0 40px 80px -48px rgba(28, 24, 19,.35)" }}>
              <div className="mv-plat-list" style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", borderRight: "1px solid rgba(28, 24, 19,.12)" }}>
                {products.map((p, i) => (<Fragment key={i}>
                  <button type="button" id={`mv-plat-tab-${i}`} className="mv-tab" aria-expanded={p.expanded} aria-controls="mv-plat-panel" onClick={p.pick} style={{ all: "unset", order: i * 2, boxSizing: "border-box", cursor: "pointer", display: "block", width: "100%", padding: "32px 32px 30px", borderBottom: "1px solid rgba(28, 24, 19,.12)", transition: "background .3s", ...p.tabSel }}>
                    <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                      <span style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontSize: "12px", letterSpacing: ".14em", color: "#665E52" }}>{p.code}</span>
                      <span style={{ fontSize: "11px", letterSpacing: ".18em", textTransform: "uppercase", padding: "5px 10px", borderRadius: "999px", ...p.badgeStyle }}>{p.status}</span>
                    </span>
                    <span style={{ display: "block", marginTop: "18px", fontFamily: "var(--font-display), Georgia, serif", fontSize: "26px", color: "#1C1813" }}>{p.name}</span>
                    <span style={{ display: "block", marginTop: "8px", fontSize: "15px", color: "#665E52" }}>{p.tag}</span>
                    <span className="mv-plat-more" aria-hidden="true">{p.expanded ? "Hide details" : "View details"}<i></i></span>
                  </button>
                </Fragment>))}
              </div>
              <div id="mv-plat-panel" role="region" aria-labelledby={`mv-plat-tab-${tab}`} className="mv-plat-panel" style={{ order: tab * 2 + 1, flex: "999 1 520px", minWidth: "0", padding: "clamp(32px, 4vw, 56px)", position: "relative", overflow: "hidden" }}>
                <div aria-hidden="true" style={{ position: "absolute", right: "-40px", bottom: "-70px", fontFamily: "var(--font-display), Georgia, serif", fontSize: "260px", lineHeight: "1", color: "rgba(128, 96, 31,.08)" }}>{cur.num}</div>
                <div key={tab} className="mv-swap mv-panel-grid" style={{ position: "relative" }}>
                 <div>
                  <div style={{ fontSize: "12px", letterSpacing: ".22em", textTransform: "uppercase", color: "var(--mv-gold)" }}>{cur.kicker}</div>
                  <h3 style={{ margin: "20px 0 0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(24px, 2.6vw, 36px)", lineHeight: "1.25" }}>{cur.headline}</h3>
                  <p style={{ margin: "20px 0 0", maxWidth: "620px", fontSize: "17px", lineHeight: "1.65", color: "#4A443B" }}>{cur.desc}</p>
                  <ul style={{ listStyle: "none", margin: "36px 0 0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 170px), 1fr))", gap: "0 24px" }}>
                    {cur.features.map((f, i) => (<Fragment key={i}>
                      <li style={{ display: "flex", gap: "14px", alignItems: "baseline", padding: "16px 0", borderTop: "1px solid rgba(28, 24, 19,.1)", fontSize: "15px", lineHeight: "1.5" }}><span aria-hidden="true" style={{ color: "var(--mv-gold)" }}>◇</span><span>{f}</span></li>
                    </Fragment>))}
                  </ul>
                  <Link href={cur.href} style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", marginTop: "32px", fontSize: "13px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--mv-gold)", borderBottom: "1px solid var(--mv-gold)" }}>{cur.cta} <span aria-hidden="true">→</span></Link>
                 </div>
                 <div aria-hidden="true" style={{ position: "relative", display: "flex", justifyContent: "center" }}>
                  {/* The laptop still's background was keyed out against ivory, so it sits on the plain panel. */}
                  {tab !== 0 && <div aria-hidden="true" style={{ position: "absolute", inset: "-10%", borderRadius: "50%", background: "radial-gradient(circle, rgba(230, 194, 115,.28), transparent 65%)" }}></div>}
                  {tab === 0 && <Image src="/images/erp-laptop.png" alt="" width={780} height={720} sizes="330px" className="mv-float" style={{ position: "relative", width: "100%", height: "auto", }} />}
                  {tab === 1 && <RingSketch label={false} style={{ position: "relative", width: "100%", height: "auto" }} />}
                  {tab === 2 && (
                    <div className="mv-glass mv-float" style={{ position: "relative", width: "100%", padding: "18px" }}>
                      <div style={{ display: "flex", justifyContent: "flex-end" }}><div style={{ padding: "10px 14px", borderRadius: "14px 14px 4px 14px", background: "rgba(28, 24, 19,.07)", fontSize: "13px", lineHeight: 1.45 }}>{QA[0].q}</div></div>
                      <div style={{ display: "flex", gap: "10px", marginTop: "14px", alignItems: "flex-start" }}>
                        <span style={{ flex: "none", width: "18px", height: "18px", marginTop: "3px", border: "1px solid var(--mv-gold)", transform: "rotate(45deg)" }}></span>
                        <span className="mv-typing" style={{ paddingTop: "6px" }}><span></span><span></span><span></span></span>
                      </div>
                    </div>
                  )}
                 </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ERP — dark band */}
        <section id="erp" style={{ position: "relative", overflow: "hidden", background: "#1C1813", color: "#FDFAF3" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: "0", opacity: ".05", backgroundImage: "radial-gradient(#E6C273 1px, transparent 1px)", backgroundSize: "44px 44px" }}></div>
          <div aria-hidden="true" className="mv-drift" style={{ position: "absolute", right: "-10%", top: "-10%", width: "720px", height: "720px", borderRadius: "50%", background: "radial-gradient(circle, rgba(230, 194, 115,.16), transparent 62%)" }}></div>
          <div aria-hidden="true" className="mv-drift" style={{ position: "absolute", left: "-15%", bottom: "5%", width: "640px", height: "640px", borderRadius: "50%", background: "radial-gradient(circle, rgba(230, 194, 115,.10), transparent 62%)", animationDelay: "-7s" }}></div>
          <div style={{ position: "relative", maxWidth: "1360px", margin: "0 auto", padding: "clamp(80px, 10vw, 140px) clamp(20px, 4vw, 56px)" }}>
            <div className="mv-reveal">
              <div style={{ fontSize: "12px", letterSpacing: ".22em", textTransform: "uppercase", color: "#E6C273" }}>02 — Metavoq jewellery software</div>
              <h2 style={{ margin: "24px 0 0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(30px, 4.6vw, 68px)", lineHeight: "1.1", letterSpacing: "-.01em" }}>Every gram,<br /><span className="mv-shine mv-shine--dark">accounted for.</span></h2>
              <p style={{ margin: "24px 0 0", maxWidth: "620px", fontSize: "17px", lineHeight: "1.65", color: "#DDD5C6" }}>The complete jewellery software — built in Pune over 25 years with the jewellers who use it every day.</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: "24px", marginTop: "64px" }}>
              <div className="mv-reveal mv-card-dark" style={{ border: "1px solid rgba(255,255,255,.12)", borderRadius: "16px", padding: "clamp(28px, 3vw, 44px)", background: "linear-gradient(160deg, rgba(230, 194, 115,.12), rgba(255,255,255,.02))" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span className="mv-shine mv-shine--dark" style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "40px" }}>B2B</span><span style={{ fontSize: "11px", letterSpacing: ".2em", textTransform: "uppercase", color: "#B8AF9F" }}>Wholesaler edition</span></div>
                <p style={{ margin: "24px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#DDD5C6" }}>For manufacturers and wholesalers: karigar gold tracking, a wholesale order app for your buyers, job work and metal accounts — with wastage and fine weight reconciled automatically.</p>
              </div>
              <div className="mv-reveal mv-card-dark" style={{ ...delay(120), border: "1px solid rgba(255,255,255,.12)", borderRadius: "16px", padding: "clamp(28px, 3vw, 44px)", background: "linear-gradient(160deg, rgba(255,255,255,.07), rgba(255,255,255,.02))" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontFamily: "var(--font-display), Georgia, serif", fontSize: "40px", color: "#E8E2D6" }}>B2C</span><span style={{ fontSize: "11px", letterSpacing: ".2em", textTransform: "uppercase", color: "#B8AF9F" }}>Retailer edition</span></div>
                <p style={{ margin: "24px 0 0", fontSize: "17px", lineHeight: "1.6", color: "#DDD5C6" }}>For showrooms and retail chains: billing and POS, GST and e-invoicing, HUID tracking, custom orders and a jewellery CRM — one stock, every branch, every channel.</p>
              </div>
            </div>

            <div className="mv-modgrid" style={{ marginTop: "24px", borderTop: "1px solid rgba(255,255,255,.1)", borderLeft: "1px solid rgba(255,255,255,.1)" }}>
              {MODULES.map((m, i) => {
                const Icon = m.icon;
                return (
                  <div key={m.code} className="mv-reveal mv-mod" style={{ ...delay((i % 4) * 90), padding: "30px 28px", borderRight: "1px solid rgba(255,255,255,.1)", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="mv-mod-ico" style={{ width: "42px", height: "42px", borderRadius: "12px", background: m.tint, display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 12px 24px -10px rgba(0,0,0,.6)" }}><Icon size={20} color="#fff" aria-hidden="true" /></span>
                      <span style={{ fontFamily: "var(--font-inter-tight), sans-serif", fontSize: "11px", color: "#8F8676" }}>{m.code}</span>
                    </div>
                    <div style={{ marginTop: "22px", fontFamily: "var(--font-display), Georgia, serif", fontSize: "19px", color: "#FDFAF3" }}>{m.name}</div>
                    <p style={{ margin: "10px 0 0", fontSize: "14px", lineHeight: "1.6", color: "#B8AF9F" }}>{m.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mv-erp-plans" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px", marginTop: "32px" }}>
              <span style={{ fontSize: "15px", color: "#DDD5C6" }}>Plans from <strong style={{ fontWeight: "600", color: "#FDFAF3" }}>₹6,000 / year</strong> · Free demo</span>
              <Link href="/" className="mv-lift" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "48px", padding: "0 26px", borderRadius: "999px", background: "#E6C273", color: "#1C1813", fontSize: "13px", fontWeight: 600, letterSpacing: ".14em", textTransform: "uppercase" }}>Explore the software <span aria-hidden="true">→</span></Link>
            </div>

            {/* Order journey */}
            <div className="mv-reveal" style={{ marginTop: "clamp(72px, 8vw, 120px)", border: "1px solid rgba(255,255,255,.1)", borderRadius: "16px", padding: "clamp(28px, 4vw, 56px)", background: "rgba(255,255,255,.03)" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px", alignItems: "baseline" }}>
                <h3 style={{ margin: "0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(20px, 2vw, 28px)" }}>The order journey, traced.</h3>
                <span style={{ fontSize: "12px", letterSpacing: ".2em", textTransform: "uppercase", color: "#B8AF9F" }}><span className="mv-pulse" style={{ color: "#E6C273" }}>●</span>  Tracked end to end</span>
              </div>
              <p style={{ margin: "16px 0 0", maxWidth: "720px", fontSize: "15px", lineHeight: "1.65", color: "#B8AF9F" }}>Custom order &amp; job card management. Much of India&apos;s jewellery business runs on orders — Metavoq tracks the full order cycle, from booking to delivery.</p>
              <div className="mv-jr-wrap" style={{ position: "relative", marginTop: "56px" }}>
                <div aria-hidden="true" className="mv-jr-line" style={{ position: "absolute", left: "10%", right: "10%", top: "13px", height: "1px", background: "linear-gradient(90deg, rgba(230, 194, 115,.1), rgba(230, 194, 115,.5), rgba(230, 194, 115,.1))" }}>
                  <div className="mv-dot" style={{ position: "absolute", top: "-4px", width: "9px", height: "9px", marginLeft: "-4px", borderRadius: "50%", background: "#F0D9A8", boxShadow: "0 0 18px 4px #E6C273" }}></div>
                </div>
                <ol className="mv-jr" style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: "32px 16px", position: "relative" }}>
                  {stages.map((s, i) => (<Fragment key={i}>
                    <li className="mv-jr-step" style={{ textAlign: "center", padding: "0 8px" }}>
                      <div style={{ width: "27px", height: "27px", margin: "0 auto", border: "1px solid #E6C273", borderRadius: "50%", background: "#1F1B16", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-inter-tight), sans-serif", fontSize: "10px", color: "#E6C273" }}>{s.n}</div>
                      <div style={{ marginTop: "22px", fontFamily: "var(--font-display), Georgia, serif", fontSize: "17px" }}>{s.name}</div>
                      <p style={{ margin: "10px 0 0", fontSize: "14px", lineHeight: "1.55", color: "#B8AF9F" }}>{s.desc}</p>
                    </li>
                  </Fragment>))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* DESIGN / CAD */}
        <section id="design" style={{ borderTop: "1px solid rgba(28, 24, 19,.08)", background: "#F6F0E3", position: "relative" }}>
          <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "clamp(80px, 10vw, 140px) clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "clamp(40px, 6vw, 96px)" }}>
            <div className="mv-reveal mv-design-art" style={{ flex: "1 1 420px", minWidth: "0", display: "flex", justifyContent: "center", position: "relative" }}>
              <div aria-hidden="true" style={{ position: "absolute", inset: "0", margin: "auto", width: "80%", aspectRatio: "1", borderRadius: "50%", background: "radial-gradient(circle, rgba(230, 194, 115,.30), transparent 65%)" }}></div>
              <RingSketch style={{ position: "relative", width: "min(100%, 520px)", height: "auto" }} />
            </div>
            <div className="mv-reveal" style={{ ...delay(150), flex: "1 1 440px", minWidth: "0" }}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".22em", textTransform: "uppercase", color: "var(--mv-gold)" }}>03 — Metavoq Design</span>
                <span style={{ fontSize: "11px", letterSpacing: ".18em", textTransform: "uppercase", padding: "6px 12px", border: "1px solid rgba(84,91,101,.45)", borderRadius: "999px", color: "#545B65" }}>Coming soon</span>
              </div>
              <h2 style={{ margin: "24px 0 0", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(28px, 3.6vw, 52px)", lineHeight: "1.15" }}>Design it the way<br />it will be cast.</h2>
              <p style={{ margin: "28px 0 0", fontSize: "17px", lineHeight: "1.65", color: "#4A443B" }}>CAD and design software made for jewellery, not adapted to it. Model rings, settings and collections — and know the metal weight in your chosen alloy before a single gram is cast.</p>
              <ul style={{ listStyle: "none", margin: "32px 0 0", padding: "0" }}>
                <li style={{ display: "flex", gap: "14px", padding: "14px 0", borderTop: "1px solid rgba(28, 24, 19,.1)", fontSize: "15px" }}><span aria-hidden="true" style={{ color: "var(--mv-gold)" }}>◇</span>Parametric ring sizing and shanks</li>
                <li style={{ display: "flex", gap: "14px", padding: "14px 0", borderTop: "1px solid rgba(28, 24, 19,.1)", fontSize: "15px" }}><span aria-hidden="true" style={{ color: "var(--mv-gold)" }}>◇</span>Stone and setting libraries</li>
                <li style={{ display: "flex", gap: "14px", padding: "14px 0", borderTop: "1px solid rgba(28, 24, 19,.1)", fontSize: "15px" }}><span aria-hidden="true" style={{ color: "var(--mv-gold)" }}>◇</span>Weight estimates by metal and purity</li>
                <li style={{ display: "flex", gap: "14px", padding: "14px 0", borderTop: "1px solid rgba(28, 24, 19,.1)", borderBottom: "1px solid rgba(28, 24, 19,.1)", fontSize: "15px" }}><span aria-hidden="true" style={{ color: "var(--mv-gold)" }}>◇</span>Designs that flow straight into your Metavoq catalogue</li>
              </ul>
              <div style={{ marginTop: "36px" }}><WaitlistForm id="wait-design" /></div>
            </div>
          </div>
        </section>

        {/* AI */}
        <section id="ai" style={{ borderTop: "1px solid rgba(28, 24, 19,.08)", position: "relative" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "40%", width: "900px", height: "900px", marginLeft: "-450px", borderRadius: "50%", background: "radial-gradient(circle, rgba(230, 194, 115,.22), transparent 62%)" }}></div>
          <div style={{ position: "relative", maxWidth: "1360px", margin: "0 auto", padding: "clamp(80px, 10vw, 140px) clamp(20px, 4vw, 56px)" }}>
            <div className="mv-reveal" style={{ textAlign: "center" }}>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "14px" }}>
                <span style={{ fontSize: "12px", letterSpacing: ".22em", textTransform: "uppercase", color: "var(--mv-gold)" }}>04 — Metavoq AI</span>
                <span style={{ fontSize: "11px", letterSpacing: ".18em", textTransform: "uppercase", padding: "6px 12px", border: "1px solid rgba(84,91,101,.45)", borderRadius: "999px", color: "#545B65" }}>Coming soon</span>
              </div>
              <h2 style={{ margin: "24px auto 0", maxWidth: "980px", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(28px, 4vw, 58px)", lineHeight: "1.15" }}>An AI fluent in the language of <span className="mv-shine">gold.</span></h2>
              <p style={{ margin: "28px auto 0", maxWidth: "640px", fontSize: "17px", lineHeight: "1.65", color: "#4A443B" }}>Trained specifically for precious metal and jewellery. It understands purity, making charges, wastage and hallmarking — and it will work on your own business data.</p>
            </div>

            <div className="mv-reveal" style={{ maxWidth: "920px", margin: "64px auto 0", border: "1px solid rgba(28, 24, 19,.14)", borderRadius: "18px", background: "rgba(255, 253, 248,.92)", boxShadow: "0 50px 100px -50px rgba(128, 96, 31,.55)", overflow: "hidden" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", padding: "16px 24px", borderBottom: "1px solid rgba(28, 24, 19,.1)" }}>
                <span style={{ fontFamily: "var(--font-michroma), sans-serif", fontSize: "12px", letterSpacing: ".14em" }}>METAVOQ AI</span>
                <span style={{ fontSize: "11px", letterSpacing: ".18em", textTransform: "uppercase", color: "#665E52" }}><span className="mv-pulse" style={{ color: "var(--mv-gold)" }}>●</span>  Connected to Metavoq</span>
              </div>
              <div style={{ padding: "clamp(24px, 3vw, 40px)" }}>
                <div key={`q${prompt}`} className="mv-swap" style={{ display: "flex", justifyContent: "flex-end" }}>
                  <div style={{ maxWidth: "80%", padding: "14px 20px", borderRadius: "18px 18px 4px 18px", background: "rgba(28, 24, 19,.07)", fontSize: "16px", lineHeight: "1.5" }}>{ai.q}</div>
                </div>
                <div style={{ display: "flex", gap: "16px", marginTop: "28px", alignItems: "flex-start", minHeight: "60px" }}>
                  <div aria-hidden="true" className={typing ? "mv-spin" : undefined} style={{ flex: "none", width: "34px", height: "34px", border: "1px solid var(--mv-gold)", background: "linear-gradient(135deg, rgba(230, 194, 115,.35), transparent)", transform: "rotate(45deg)", margin: "4px", animationDuration: "2.5s" }}></div>
                  <div aria-live="polite" style={{ flex: 1, minWidth: 0 }}>
                    {typing
                      ? <span className="mv-typing" aria-label="Metavoq AI is typing" style={{ display: "inline-block", paddingTop: "14px" }}><span></span><span></span><span></span></span>
                      : <p key={`a${prompt}`} className="mv-swap" style={{ margin: "0", fontSize: "16px", lineHeight: "1.7", color: "#2B2620", whiteSpace: "pre-line" }}>{ai.a}</p>}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", padding: "20px 24px", borderTop: "1px solid rgba(28, 24, 19,.1)" }}>
                {prompts.map((c, i) => (<Fragment key={i}>
                  <button type="button" onClick={c.pick} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", font: "inherit", fontSize: "14px", cursor: "pointer", transition: "all .3s", ...c.chipSel }}>{c.label}</button>
                </Fragment>))}
              </div>
            </div>
            <div className="mv-reveal" style={{ maxWidth: "560px", margin: "48px auto 0" }}><WaitlistForm id="wait-ai" product="ai" /></div>
          </div>
        </section>

        {/* INDUSTRIES */}
        <section id="trade" style={{ borderTop: "1px solid rgba(28, 24, 19,.08)", background: "#F6F0E3" }}>
          <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "clamp(80px, 10vw, 140px) clamp(20px, 4vw, 56px)" }}>
            <div style={{ fontSize: "12px", letterSpacing: ".22em", textTransform: "uppercase", color: "var(--mv-gold)" }}>05 — For every desk of the trade</div>
            <div style={{ marginTop: "48px", borderTop: "1px solid rgba(28, 24, 19,.14)" }}>
              {INDUSTRIES.map((r, i) => (
                <Link key={r.n} href={r.href} className="mv-row mv-reveal" style={{ ...delay(i * 100), display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "12px 32px", padding: "32px 0", borderBottom: "1px solid rgba(28, 24, 19,.14)" }}>
                  <span style={{ width: "60px", fontFamily: "var(--font-inter-tight), sans-serif", fontSize: "12px", color: "#6E665A" }}>{r.n}</span>
                  <span style={{ flex: "1 1 360px", fontFamily: "var(--font-display), Georgia, serif", fontSize: "clamp(22px, 3vw, 40px)" }}>{r.name}</span>
                  <span style={{ flex: "1 1 320px", display: "flex", justifyContent: "space-between", gap: "16px", fontSize: "15px", lineHeight: "1.6", color: "#665E52" }}>{r.desc}<span className="mv-row-arrow" aria-hidden="true" style={{ fontSize: "20px", paddingRight: "8px" }}>→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA — dark close */}
        <section id="contact" style={{ position: "relative", overflow: "hidden", background: "#1C1813", color: "#FDFAF3" }}>
          <div aria-hidden="true" className="mv-drift" style={{ position: "absolute", left: "-10%", top: "-30%", width: "760px", height: "760px", borderRadius: "50%", background: "radial-gradient(circle, rgba(230, 194, 115,.18), transparent 62%)" }}></div>
          <svg className="mv-spin" viewBox="0 0 400 400" aria-hidden="true" style={{ position: "absolute", right: "-180px", top: "50%", width: "640px", height: "640px", marginTop: "-320px", opacity: ".45" }}>
            <polygon points="380,200 366,269 327,327 269,366 200,380 131,366 73,327 34,269 20,200 34,131 73,73 131,34 200,20 269,34 327,73 366,131" fill="none" stroke="#E6C273" strokeWidth=".8"></polygon>
            <polygon points="330,200 274,231 292,292 231,274 200,330 169,274 108,292 126,231 70,200 126,169 108,108 169,126 200,70 231,126 292,108 274,169" fill="rgba(230, 194, 115,.04)" stroke="#E6C273" strokeWidth=".8"></polygon>
            <polygon points="274,169 274,231 231,274 169,274 126,231 126,169 169,126 231,126" fill="rgba(230, 194, 115,.08)" stroke="#E6C273" strokeWidth=".8"></polygon>
          </svg>
          <div className="mv-reveal" style={{ position: "relative", maxWidth: "1360px", margin: "0 auto", padding: "clamp(96px, 12vw, 180px) clamp(20px, 4vw, 56px)" }}>
            <h2 style={{ margin: "0", maxWidth: "1000px", fontFamily: "var(--font-display), Georgia, serif", fontWeight: "400", fontSize: "clamp(32px, 5.4vw, 80px)", lineHeight: "1.08", letterSpacing: "-.02em" }}>Bring your business <span className="mv-shine mv-shine--dark">into the light.</span></h2>
            <p style={{ margin: "32px 0 0", maxWidth: "560px", fontSize: "18px", lineHeight: "1.6", color: "#DDD5C6" }}>See Metavoq on your own stock, your own karigars and your own counters.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", marginTop: "44px" }}>
              <Link href="/contact" className="mv-lift" style={{ display: "inline-flex", alignItems: "center", gap: "12px", minHeight: "56px", padding: "0 32px", background: "#E6C273", color: "#1C1813", borderRadius: "999px", fontSize: "13px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase" }}>Book a demo <span aria-hidden="true">→</span></Link>
              <a href={CONTACT.phoneHref} style={{ display: "inline-flex", alignItems: "center", minHeight: "56px", padding: "0 32px", border: "1px solid rgba(253, 250, 243,.3)", borderRadius: "999px", fontSize: "13px", letterSpacing: ".14em", textTransform: "uppercase", color: "#FDFAF3" }}>{CONTACT.phoneDisplay}</a>
            </div>
          </div>
        </section>

        </div>

      </div>
  );
}
