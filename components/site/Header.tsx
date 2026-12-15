import Link from "next/link";
import Logo from "./Logo";

export default function Header() {
  return (
    <header style={{ position: "relative", zIndex: "3", borderBottom: "1px solid rgba(22,19,15,.08)", background: "#F5F1E8" }}>
      <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "18px clamp(20px, 4vw, 56px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px 20px" }}>
        <Logo priority />
        <nav aria-label="Primary" style={{ display: "flex", flexWrap: "wrap", gap: "4px clamp(16px, 2.6vw, 40px)", fontSize: "13px", letterSpacing: ".14em", textTransform: "uppercase" }}>
          <Link href="/#platform" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px" }}>Platform</Link>
          <Link href="/erp" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px" }}>ERP</Link>
          <Link href="/design" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px" }}>Design</Link>
          <Link href="/ai" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px" }}>AI</Link>
          <Link href="/#trade" style={{ display: "inline-flex", alignItems: "center", minHeight: "44px" }}>Industries</Link>
        </nav>
        <Link href="/contact" style={{ display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "44px", padding: "0 22px", border: "1px solid var(--mv-gold)", borderRadius: "999px", color: "var(--mv-gold)", fontSize: "13px", letterSpacing: ".14em", textTransform: "uppercase" }}>Book a demo <span aria-hidden="true">→</span></Link>
      </div>
    </header>
  );
}
