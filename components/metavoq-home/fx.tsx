"use client";

/**
 * Motion helpers for the homepage. Every effect starts from the final, readable state
 * (server HTML, no-JS, reduced motion) and only animates once the page is hydrated.
 */

import { useEffect, useRef, useState } from "react";

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fades `.mv-reveal` elements up as they scroll into view. Mount once per page. */
export function useReveal() {
  useEffect(() => {
    if (reducedMotion() || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".mv-reveal"));
    // Anything already on screen stays visible; only content further down is hidden and revealed.
    els.forEach((el) => { if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-in"); });
    root.classList.add("mv-js");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    els.forEach((el) => { if (!el.classList.contains("is-in")) io.observe(el); });
    return () => { io.disconnect(); root.classList.remove("mv-js"); };
  }, []);
}

/** "500+" counts up from 0 when scrolled into view. Values without a leading number are shown as-is. */
export function CountUp({ value, style }: { value: string; style?: React.CSSProperties }) {
  const m = value.match(/^(\d+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!m || !el || reducedMotion() || !("IntersectionObserver" in window)) return;
    const target = Number(m[1]);
    const suffix = m[2];
    let raf = 0;
    const run = () => {
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        setShown(`${Math.round(target * (1 - Math.pow(1 - p, 3)))}${suffix}`);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); run(); } }, { threshold: 0.5 });
    if (el.getBoundingClientRect().top > window.innerHeight) setShown(`0${suffix}`);
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return (
    <>
      <span ref={ref} aria-hidden="true" style={style}>{shown}</span>
      <span className="mv-sr">{value}</span>
    </>
  );
}
