import Link from "next/link";
import type { ReactNode } from "react";
import DemoForm from "./DemoForm";
import { CONTACT, TRUST_STATS } from "@/lib/site";

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function Crumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mv-crumbs">
      <ol>
        {items.map((it) => (
          <li key={it.name}>{it.href ? <Link href={it.href}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}</li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
  children,
  badge,
}: {
  eyebrow: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  crumbs?: { name: string; href?: string }[];
  children?: ReactNode;
  badge?: ReactNode;
}) {
  return (
    <section className="mv-hero">
      <div className="mv-wrap">
        {crumbs && <div style={{ marginBottom: "28px" }}><Crumbs items={crumbs} /></div>}
        <div className="mv-row" style={{ gap: "14px" }}>
          <span className="mv-eyebrow">{eyebrow}</span>
          {badge}
        </div>
        <h1 className="mv-h1">{title}</h1>
        {lede && <p className="mv-lede">{lede}</p>}
        {children && <div className="mv-row" style={{ marginTop: "40px" }}>{children}</div>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, lede, center }: { eyebrow?: ReactNode; title: ReactNode; lede?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? "mv-center" : undefined}>
      {eyebrow && <div className="mv-eyebrow">{eyebrow}</div>}
      <h2 className="mv-h2" style={{ marginTop: eyebrow ? "24px" : 0, ...(center ? { marginLeft: "auto", marginRight: "auto", maxWidth: "980px" } : { maxWidth: "980px" }) }}>{title}</h2>
      {lede && <p className="mv-lede" style={{ fontSize: "17px" }}>{lede}</p>}
    </div>
  );
}

export function Faq({ faqs }: { faqs: readonly { question: string; answer: string }[] }) {
  return (
    <div className="mv-faq">
      {faqs.map((f) => (
        <details key={f.question}>
          <summary><h3>{f.question}</h3></summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function TrustStats({ label }: { label: string }) {
  return (
    <section aria-label={label}>
      <div className="mv-wrap">
        <div className="mv-stats" style={{ borderTop: "none" }}>
          {TRUST_STATS.map((s, i) => (
            <div key={s.label}>
              <div className={i === 0 ? "mv-stat-num mv-gold" : "mv-stat-num"}>{s.number}</div>
              <div className="mv-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Closing demo-request block used across ERP pages. */
export function ContactSection({
  eyebrow = "Get Started",
  title = (<>Ready to <span className="mv-gold">Transform</span> Your Jewelry Business?</>),
  lede = "Book a personalized demo with our experts.",
  headingLevel = "h2",
}: {
  eyebrow?: ReactNode;
  title?: ReactNode;
  lede?: ReactNode;
  headingLevel?: "h1" | "h2";
}) {
  const H = headingLevel;
  return (
    <section id="contact" className="mv-section">
      <div className="mv-wrap mv-split">
        <div>
          <div className="mv-eyebrow">{eyebrow}</div>
          <H className="mv-h2" style={{ marginTop: "24px" }}>{title}</H>
          <p className="mv-lede" style={{ fontSize: "17px" }}>{lede}</p>
          <p className="mv-text mv-mt">
            Or call <a className="mv-inline-link" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>, write to{" "}
            <a className="mv-inline-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>, or{" "}
            <a className="mv-inline-link" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">chat with us on WhatsApp</a>.
          </p>
        </div>
        <div><DemoForm /></div>
      </div>
    </section>
  );
}

const CROSS = {
  erp: { href: "/", name: "Jewellery Software", text: "Billing, GST, HUID stock, karigars, B2B orders and a wholesale marketplace — the complete jewellery software.", cta: "Explore the software" },
  ai: { href: "/ai", name: "Metavoq AI", text: "An AI trained for precious metal and jewellery that answers from your own Metavoq data.", cta: "Join the waitlist" },
  design: { href: "/design", name: "Metavoq Design", text: "Jewellery CAD with weight estimates by alloy and purity. Designs flow into your Metavoq catalogue.", cta: "Join the waitlist" },
} as const;

/** "Pair Metavoq with Metavoq AI" — links the products to each other. */
export function CrossSell({ current, title }: { current: keyof typeof CROSS; title: string }) {
  const others = (Object.keys(CROSS) as (keyof typeof CROSS)[]).filter((k) => k !== current);
  return (
    <section className="mv-section mv-section--alt">
      <div className="mv-wrap">
        <SectionHead eyebrow="One platform" title={title} />
        <div className="mv-grid mv-grid--wide mv-mt-l">
          {others.map((k) => {
            const c = CROSS[k];
            return (
              <Link key={k} href={c.href} className="mv-card mv-card--hover">
                <div className="mv-row" style={{ justifyContent: "space-between" }}>
                  <span className="mv-h3">{c.name}</span>
                  {k === "erp" ? <span className="mv-badge">Live</span> : <span className="mv-badge mv-badge--soon">Coming soon</span>}
                </div>
                <p className="mv-text" style={{ marginTop: "16px" }}>{c.text}</p>
                <span className="mv-arrow-link" style={{ marginTop: "20px" }}>{c.cta} <span aria-hidden="true">→</span></span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
