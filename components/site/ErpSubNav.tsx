"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Overview" },
  { href: "/erp/features", label: "Features" },
  { href: "/erp/pricing", label: "Pricing" },
  { href: "/erp/guides", label: "Guides" },
];

export default function ErpSubNav() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));
  return (
    <div className="mv-subnav">
      <div className="mv-wrap">
        <Link href="/" className="mv-subnav__brand">
          Jewellery Software
        </Link>
        <nav aria-label="Jewellery software">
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
