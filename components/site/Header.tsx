"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";

/** The jewellery software leads; Design and AI are add-ons still to come. */
const LINKS = [
  { href: "/", label: "Software" },
  { href: "/erp/pricing", label: "Pricing" },
  // Hidden for now; the /platform page still exists. Uncomment to show it in the menu again.
  // { href: "/platform", label: "Platform" },
  { href: "/design", label: "Design", soon: true },
  { href: "/ai", label: "AI", soon: true },
];

export default function Header() {
  const path = usePathname();
  // The menu remembers which page it was opened on, so it closes by itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => setOpenOn((typeof v === "function" ? v(open) : v) ? path : null);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`mv-head${open ? " is-open" : ""}`}>
      <div className="mv-head__bar">
        <Logo priority />
        <nav id="mv-primary" aria-label="Primary" className="mv-head__nav">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}{l.soon && <span className="mv-head__soon">Soon</span>}</Link>
          ))}
          <Link href="/contact" className="mv-head__cta mv-head__cta--menu" onClick={() => setOpen(false)}>Book a demo <span aria-hidden="true">→</span></Link>
        </nav>
        <Link href="/contact" className="mv-head__cta mv-head__cta--bar">Book a demo <span aria-hidden="true">→</span></Link>
        <button type="button" className="mv-head__toggle" aria-expanded={open} aria-controls="mv-primary" onClick={() => setOpen((o) => !o)}>
          <span className="mv-sr">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="mv-head__icon"><i></i><i></i></span>
        </button>
      </div>
    </header>
  );
}
