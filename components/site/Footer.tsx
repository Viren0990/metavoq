import Link from "next/link";
import Logo from "./Logo";
import { CONTACT, SOCIAL_LINKS } from "@/lib/site";

const col = { fontSize: "11px", letterSpacing: ".2em", textTransform: "uppercase", color: "#6E665A", marginBottom: "10px" } as const;
const item = { display: "block" } as const;

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid rgba(28, 24, 19,.1)", background: "#FDFAF3", overflow: "hidden" }}>
      <div style={{ maxWidth: "1360px", margin: "0 auto", padding: "64px clamp(20px, 4vw, 56px) 40px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "48px" }}>
          <div style={{ flex: "1 1 280px", maxWidth: "360px" }}>
            <Logo />
            <p style={{ margin: "24px 0 0", fontSize: "15px", lineHeight: "1.6", color: "#665E52" }}>Software for the precious metal and jewellery industry. Pune, India.</p>
            <p style={{ margin: "16px 0 0", fontSize: "15px", lineHeight: "1.9" }}>
              <a href={CONTACT.phoneHref} style={item}>{CONTACT.phoneDisplay}</a>
              <a href={`mailto:${CONTACT.email}`} style={item}>{CONTACT.email}</a>
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "40px 64px", fontSize: "14px", lineHeight: "2.2" }}>
            <div>
              <div style={col}>Products</div>
              <Link href="/" style={item}>Jewellery software</Link>
              <Link href="/design" style={item}>Metavoq Design</Link>
              <Link href="/ai" style={item}>Metavoq AI</Link>
              <Link href="/erp/pricing" style={item}>Pricing</Link>
            </div>
            <div>
              <div style={col}>Software</div>
              <Link href="/erp/features" style={item}>All features</Link>
              <Link href="/erp/custom-orders" style={item}>Custom orders</Link>
              <Link href="/erp/karigar-tracking" style={item}>Karigar gold tracking</Link>
              <Link href="/erp/huid-tracking" style={item}>HUID &amp; stock tracking</Link>
              <Link href="/erp/gst-billing" style={item}>GST billing &amp; e-invoice</Link>
              <Link href="/erp/wholesale-app" style={item}>Wholesale order app</Link>
              <Link href="/erp/crm" style={item}>Jewellery CRM</Link>
              <Link href="/erp/purchase-history" style={item}>Purchase history</Link>
              <Link href="/erp/jewellery-software-pune" style={item}>Jewellery software in Pune</Link>
            </div>
            <div>
              <div style={col}>Company</div>
              <Link href="/about" style={item}>Our story</Link>
              <Link href="/erp/guides" style={item}>Guides</Link>
              <Link href="/contact" style={item}>Contact</Link>
              <Link href="/careers" style={item}>Careers</Link>
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" style={item}>Facebook</a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer" style={item}>Instagram</a>
            </div>
            <div>
              <div style={col}>Legal</div>
              <Link href="/privacy" style={item}>Privacy</Link>
              <Link href="/terms" style={item}>Terms</Link>
            </div>
          </div>
        </div>
        {/* Decorative wordmark as SVG: scales to any width, and is not text for contrast checks. */}
        <svg aria-hidden="true" focusable="false" viewBox="0 0 1000 132" style={{ display: "block", width: "100%", height: "auto", marginTop: "72px" }}>
          <text x="500" y="118" textAnchor="middle" textLength="1000" lengthAdjust="spacingAndGlyphs" fontSize="150" style={{ fontFamily: "var(--font-michroma), sans-serif", fill: "rgba(128, 96, 31,.13)" }}>METAVOQ</text>
        </svg>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", marginTop: "32px", fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#6E665A" }}>
          <span>© {new Date().getFullYear()} Metavoq</span><span>metavoq.com</span>
        </div>
      </div>
    </footer>
  );
}
