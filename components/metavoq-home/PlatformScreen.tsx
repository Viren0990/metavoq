"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AI_DEMO } from "@/lib/content/aiDemo";

/*
 * Homepage hero visual: three app cards fanned out. A ring is designed, then a bill is made,
 * then the AI answers, one card at a time; everything rests, wipes out and starts again.
 * Phones show only the card that's currently working.
 * Decorative (aria-hidden); figures are sample data. Pauses off-screen; reduced motion shows it finished.
 */

const TICK_MS = 500;
const TICKS = 34; // 17 s per cycle
const RESET = 31; // from this tick everything wipes out

const d = (ms: number) => ({ "--ps-d": `${ms}ms` }) as CSSProperties;

// The three cards fanned out on a 1180×440 reference stage (x = card centre).
const STAGE = { w: 1180, h: 424 };
const CARDS = {
  design: { x: 226, y: 34, w: 344, h: 386, rot: -5, z: 1, label: "Metavoq Design" },
  erp: { x: 590, y: 0, w: 364, h: 420, rot: 0, z: 3, label: "Metavoq" },
  ai: { x: 954, y: 34, w: 344, h: 386, rot: 5, z: 2, label: "Ask Metavoq" },
} as const;
type CardKey = keyof typeof CARDS;

function AiAnswer({ text, start, instant }: { text: string; start: boolean; instant: boolean }) {
  const [n, setN] = useState(0);
  const shown = instant ? text.length : n;
  useEffect(() => {
    if (instant || !start || n >= text.length) return;
    const t = setTimeout(() => setN((v) => v + 2), 28);
    return () => clearTimeout(t);
  }, [instant, start, n, text.length]);
  return <p className="mv-ps-answer">{text.slice(0, shown)}{start && shown < text.length && <span className="mv-ps-caret" />}</p>;
}

export default function PlatformScreen() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [tick, setTick] = useState(0);
  const [scale, setScale] = useState<number | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    const ro = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      setScale(Math.min(1.05, width / STAGE.w, Math.max(height - 20, 240) / STAGE.h));
    });
    ro.observe(el);
    const t = setTimeout(() => setOpen(true), 150);
    return () => { io.disconnect(); ro.disconnect(); clearTimeout(t); mq.removeEventListener("change", update); };
  }, []);

  const run = visible && !reduced;
  useEffect(() => {
    if (!run) return;
    const t = setInterval(() => setTick((v) => v + 1), TICK_MS);
    return () => clearInterval(t);
  }, [run]);

  const cycle = Math.floor(tick / TICKS);
  const t = reduced ? RESET - 1 : tick % TICKS;
  const on = (from: number) => t >= from && t < RESET;
  const active = t < 9 ? "design" : t < 17 ? "erp" : t < RESET ? "ai" : "";

  const qa = AI_DEMO[cycle % AI_DEMO.length];
  const answer = qa.a.split("\n").filter(Boolean).slice(0, 3).join("\n");

  const pane = (key: CardKey) => `mv-ps-pane mv-ps-pane--${key}${active === key || (!active && key === "erp") ? " is-active" : ""}`;
  const place = (key: CardKey): CSSProperties => {
    const c = CARDS[key];
    const lift = active === key ? -10 : 0;
    return {
      left: c.x - c.w / 2, width: c.w, height: c.h, zIndex: c.z,
      transform: open || reduced
        ? `translateY(${c.y + lift}px) rotate(${c.rot}deg)`
        : `translate(${(STAGE.w / 2 - c.x) * 0.85}px, ${c.y + 90}px) rotate(0deg) scale(.94)`,
    };
  };
  const bar = (key: CardKey) => (
    <div className="mv-ps-bar"><span className="mv-ps-dots"><i /><i /><i /></span><span className="mv-ps-url">{CARDS[key].label}</span></div>
  );

  return (
    <div ref={ref} className="mv-ps" aria-hidden="true">
        <div
          className={`mv-ps-stage is-${active || "rest"}`}
          style={{ width: STAGE.w, height: STAGE.h, transform: `translateX(-50%) scale(${scale ?? 1})`, visibility: scale === null ? "hidden" : undefined }}
        >
          {/* Design: a ring being drawn */}
          <section className={pane("design")} style={place("design")}>
            {bar("design")}
            <div className="mv-ps-inner">
            <header className="mv-ps-head"><span>Solitaire ring</span></header>
            <div className="mv-ps-design">
              <svg viewBox="0 0 200 170" className={`mv-ps-ring${on(1) ? " is-drawn" : ""}`}>
                <g fill="none" stroke="rgba(28, 24, 19,.14)" strokeDasharray="3 4">
                  <path d="M100 6 L100 166 M22 108 L178 108" />
                </g>
                {/* Soft fills that settle in once the lines are drawn */}
                <path className="mv-ps-fill" d="M100 52 a56 56 0 1 0 0.01 0 Z M100 61 a47 47 0 1 0 0.01 0 Z" fillRule="evenodd" fill="rgba(230, 194, 115,.22)" style={d(1400)} />
                <path className="mv-ps-fill" d="M78 34 L88 22 L112 22 L122 34 L100 56 Z" fill="#E3EEF4" style={d(1700)} />
                <g fill="none" stroke="#1C1813" strokeWidth="1.3">
                  <circle className="mv-ps-s" pathLength={1} style={d(0)} cx="100" cy="108" r="56" />
                  <circle className="mv-ps-s" pathLength={1} style={d(250)} cx="100" cy="108" r="47" />
                </g>
                <g fill="none" stroke="#80601F" strokeWidth="1.3">
                  <path className="mv-ps-s" pathLength={1} style={d(700)} d="M92 53 C89 46 83 38 80 28 L83 26" />
                  <path className="mv-ps-s" pathLength={1} style={d(800)} d="M108 53 C111 46 117 38 120 28 L117 26" />
                  <path className="mv-ps-s" pathLength={1} style={d(1000)} d="M78 34 L88 22 L112 22 L122 34 Z" />
                  <path className="mv-ps-s" pathLength={1} style={d(1150)} d="M78 34 L100 56 L122 34" />
                  <path className="mv-ps-s" pathLength={1} style={d(1300)} d="M88 22 L84 34 M100 22 L94 34 M100 22 L106 34 M112 22 L116 34 M90 34 L100 56 L110 34" strokeWidth=".7" />
                </g>
                <g fill="none" stroke="rgba(28, 24, 19,.5)" strokeWidth=".8">
                  <path className="mv-ps-s" pathLength={1} style={d(1500)} d="M53 108 L147 108 M53 103 L53 113 M147 103 L147 113" />
                </g>
              </svg>
              <dl className="mv-ps-params">
                <div className={on(5) ? "is-in" : ""}><dt>Ring size</dt><dd>14 · Ø 17.30 mm</dd></div>
                <div className={on(6) ? "is-in" : ""}><dt>Metal</dt><dd>Au 750 · 18K yellow</dd></div>
                <div className={on(7) ? "is-in" : ""}><dt>Est. weight</dt><dd className="mv-ps-gold">3.8 g</dd></div>
              </dl>
            </div>
            </div>
          </section>

          {/* ERP: a bill being made */}
          <section className={pane("erp")} style={place("erp")}>
            {bar("erp")}
            <div className="mv-ps-inner">
            <header className="mv-ps-head"><span>New bill</span></header>
            <div className="mv-ps-bill">
              <div className="mv-ps-cust">Mrs. Anjali Sharma <span>· 22K rate ₹6,200/g</span></div>
              <div className={`mv-ps-row${on(10) ? " is-in" : ""}`}><span>Gold choker set 22K<small>Net 35.2 g · MC 12%</small></span><b>₹2,45,000</b></div>
              <div className={`mv-ps-row${on(11) ? " is-in" : ""}`}><span>Festive discount</span><b className="mv-ps-green">−₹5,000</b></div>
              <div className={`mv-ps-row${on(12) ? " is-in" : ""}`}><span>GST 3%</span><b>₹7,200</b></div>
              <div className={`mv-ps-total${on(13) ? " is-in" : ""}`}><span>Net payable</span><b>₹2,47,200</b></div>
              <div className={`mv-ps-btn${on(15) ? " is-done" : ""}`}>{on(15) ? "✓ Invoice generated" : "Generate invoice"}</div>
            </div>
            </div>
          </section>

          {/* AI: a query being answered */}
          <section className={pane("ai")} style={place("ai")}>
            {bar("ai")}
            <div className="mv-ps-inner">
            <header className="mv-ps-head"><span>Connected to Metavoq</span></header>
            <div className="mv-ps-ai">
              <div className={`mv-ps-q${on(18) ? " is-in" : ""}`}>{qa.q}</div>
              <div className={`mv-ps-a${on(19) ? " is-in" : ""}`}>
                <span className="mv-ps-avatar">◆</span>
                <AiAnswer key={cycle} text={answer} start={on(20)} instant={reduced} />
              </div>
            </div>
            </div>
          </section>
        </div>
    </div>
  );
}
