"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/purchases", label: "Purchases" },
  { href: "/admin/customers", label: "Customers" },
];

export default function AdminTabs() {
  const path = usePathname();
  return (
    <nav className="mv-admin-tabs" aria-label="Admin" style={{ marginTop: "16px" }}>
      {TABS.map((t) => (
        <Link key={t.href} href={t.href} aria-current={path === t.href ? "page" : undefined}>{t.label}</Link>
      ))}
    </nav>
  );
}
