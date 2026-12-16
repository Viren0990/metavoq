import Link from "next/link";
import type { ReactNode } from "react";
import { ContactSection, CrossSell, Faq, JsonLd, PageHero, SectionHead } from "./ui";
import { featurePages, type FeaturePage } from "@/lib/content/featurePages";
import { guides as allGuides, type Guide } from "@/lib/content/guides";
import { CONTACT } from "@/lib/site";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export function featureMetadata(page: FeaturePage) {
  return pageMetadata({ title: page.title, description: page.description, path: page.path, keywords: page.keywords });
}

export default function FeaturePageView({ page, h1, children }: { page: FeaturePage; h1?: ReactNode; children?: ReactNode }) {
  const related = page.related.map((slug) => featurePages.find((p) => p.slug === slug)).filter((p): p is FeaturePage => Boolean(p));
  const guides = (page.guides ?? []).map((slug) => allGuides.find((g) => g.slug === slug)).filter((g): g is Guide => Boolean(g));

  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(page.faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Metavoq ERP", path: "/erp" },
            { name: "Features", path: "/erp/features" },
            { name: page.navLabel, path: page.path },
          ]),
        ]}
      />

      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Metavoq ERP", href: "/erp" }, { name: "Features", href: "/erp/features" }, { name: page.navLabel }]}
        eyebrow={<>{page.eyebrow} · Metavoq ERP</>}
        title={h1 ?? page.h1}
        lede={page.intro}
      >
        <Link href="/contact" className="mv-btn">Book a Free Demo <span aria-hidden="true">→</span></Link>
        <Link href="/erp/pricing" className="mv-btn mv-btn--ghost">See Pricing — from ₹6,000/year</Link>
      </PageHero>

      {children}

      {/* BENEFITS */}
      <section className="mv-section">
        <div className="mv-wrap">
          <SectionHead eyebrow="01 — Benefits" title="What you get" />
          <div className="mv-hairgrid mv-mt-l">
            {page.benefits.map((b, i) => (
              <div key={b.title}>
                <div className="mv-num">B.{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mv-h4" style={{ marginTop: "22px" }}>{b.title}</h3>
                <p className="mv-small">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mv-section mv-section--alt">
        <div className="mv-wrap mv-split">
          <SectionHead eyebrow="02 — Workflow" title="How it works" />
          <ol className="mv-steps">
            {page.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="mv-section">
        <div className="mv-wrap">
          <SectionHead eyebrow="03 — FAQ" title="Common questions" />
          <div className="mv-mt-l"><Faq faqs={page.faqs} /></div>
          <p className="mv-text mv-mt">
            More questions?{" "}
            <a className="mv-inline-link" href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>
          </p>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="mv-section mv-section--alt">
          <div className="mv-wrap">
            <SectionHead eyebrow="04 — Works with" title="Related features" />
            <div className="mv-grid mv-mt-l">
              {related.map((r) => (
                <Link key={r.slug} href={r.path} className="mv-card mv-card--hover" style={{ background: "#F5F1E8" }}>
                  <div className="mv-h4">{r.navLabel}</div>
                  <div className="mv-small" style={{ marginTop: "8px" }}>{r.eyebrow} <span aria-hidden="true">→</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* GUIDES */}
      {guides.length > 0 && (
        <section className="mv-section">
          <div className="mv-wrap">
            <SectionHead eyebrow="05 — Learn more" title="Guides on this topic" />
            <div className="mv-grid mv-mt-l">
              {guides.map((g) => (
                <Link key={g.slug} href={`/erp/guides/${g.slug}`} className="mv-card mv-card--hover">
                  <div className="mv-h4">{g.title}</div>
                  <div className="mv-small" style={{ marginTop: "10px" }}>{g.readMinutes} min read <span aria-hidden="true">→</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactSection />
      <CrossSell current="erp" title="Pair Metavoq ERP with Metavoq AI" />
    </>
  );
}
