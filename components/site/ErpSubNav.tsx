"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const LINKS = [
  { href: "/", label: "Overview" },
  { href: "/erp/features", label: "Features" },
  { href: "/erp/pricing", label: "Pricing" },
  { href: "/erp/guides", label: "Guides" },
  { href: "/about", label: "Our story" },
];

export default function ErpSubNav() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));
  const navRef = useRef<HTMLElement>(null);

  // On phones the bar scrolls sideways: bring the current page's link into view.
  useEffect(() => {
    const nav = navRef.current;
    const cur = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !cur || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
  }, [path]);

  return (
    <div className="mv-subnav">
      <div className="mv-wrap">
        <Link href="/" className="mv-subnav__brand">
          Jewellery Software
        </Link>
        <nav ref={navRef} aria-label="Jewellery software">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={isActive(l.href) ? "page" : undefined}>{l.label}</Link>
              </li>
            ))}
            <li><Link href="/contact" className="mv-subnav__cta">Book demo →</Link></li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
