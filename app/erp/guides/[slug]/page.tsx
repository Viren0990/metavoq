import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection, Crumbs, JsonLd } from "@/components/site/ui";
import { getGuide, guides, type GuideBlock } from "@/lib/content/guides";
import { FOUNDER } from "@/lib/site";
import { abs, breadcrumbJsonLd, faqJsonLd, ORG_ID, pageMetadata, WEBSITE_ID } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const meta = pageMetadata({ title: guide.seoTitle ?? guide.title, description: guide.description, keywords: guide.keywords, path: `/erp/guides/${guide.slug}`, type: "article" });
  return {
    ...meta,
    authors: [{ name: FOUNDER.name }],
    openGraph: { ...meta.openGraph, type: "article" as const, publishedTime: guide.published, modifiedTime: guide.updated },
  };
}

const formatDate = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "ul":
      return <ul>{block.items.map((i) => <li key={i}>{i}</li>)}</ul>;
    case "ol":
      return <ol>{block.items.map((i) => <li key={i}>{i}</li>)}</ol>;
    case "callout":
      return <div className="mv-callout">{block.text}</div>;
    case "table":
      return (
        <div className="mv-table-wrap">
          <table>
            <thead><tr>{block.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
            <tbody>{block.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
          </table>
        </div>
      );
  }
}

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).slug);
  if (!guide) notFound();
  const path = `/erp/guides/${guide.slug}`;
  // The next three guides in the list (wrapping round), so every guide is linked from three others.
  const at = guides.findIndex((g) => g.slug === guide.slug);
  const others = [1, 2, 3].map((n) => guides[(at + n) % guides.length]);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            datePublished: guide.published,
            dateModified: guide.updated,
            mainEntityOfPage: abs(path),
            inLanguage: "en-IN",
            keywords: guide.keywords.join(", "),
            isPartOf: { "@id": WEBSITE_ID },
            author: { "@type": "Person", name: FOUNDER.name, jobTitle: FOUNDER.role, url: abs("/about") },
            publisher: { "@type": "Organization", "@id": ORG_ID, name: "METAVOQ", logo: { "@type": "ImageObject", url: abs("/metavoq-logo.png") } },
          },
          faqJsonLd(guide.faqs),
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Metavoq ERP", path: "/erp" }, { name: "Guides", path: "/erp/guides" }, { name: guide.title, path }]),
        ]}
      />
      <article>
        <header className="mv-hero">
          <div className="mv-wrap mv-narrow">
            <Crumbs items={[{ name: "Home", href: "/" }, { name: "Guides", href: "/erp/guides" }, { name: guide.category }]} />
            <p className="mv-eyebrow" style={{ margin: "28px 0 0" }}>{guide.category} · {guide.readMinutes} min read</p>
            <h1 className="mv-h1" style={{ fontSize: "clamp(28px, 3.6vw, 50px)" }}>{guide.title}</h1>
            <p className="mv-small" style={{ marginTop: "24px" }}>
              By <Link className="mv-inline-link" href="/about">{FOUNDER.name}</Link>, {FOUNDER.role} · Updated {formatDate(guide.updated)}
            </p>
          </div>
        </header>
        <div className="mv-section" style={{ borderTop: "none" }}>
          <div className="mv-wrap mv-narrow mv-prose">
            <div className="mv-callout" style={{ marginTop: 0 }}>
              <p className="mv-eyebrow" style={{ margin: "0 0 8px" }}>Short answer</p>
              <p style={{ margin: 0 }}>{guide.summary}</p>
            </div>
            {guide.sections.map((s) => (
              <section key={s.heading}>
                <h2>{s.heading}</h2>
                {s.blocks.map((b, i) => <Block key={i} block={b} />)}
              </section>
            ))}
            {guide.regulatoryNote && (
              <p className="mv-small" style={{ marginTop: "32px" }}>
                Rules and thresholds change. This guide reflects our understanding as of {formatDate(guide.updated)} and is not legal or tax advice — always check the latest BIS / GSTN notifications or ask your CA.
              </p>
            )}
            {guide.disclaimer && <p className="mv-small" style={{ marginTop: "16px" }}>{guide.disclaimer}</p>}

            <div className="mv-card" style={{ margin: "48px 0" }}>
              <p style={{ margin: 0, color: "#16130F" }}>{guide.cta.text}</p>
              <Link href={guide.cta.href} className="mv-btn" style={{ marginTop: "20px", borderBottom: "none", color: "#FBF8F2" }}>{guide.cta.label} <span aria-hidden="true">→</span></Link>
            </div>

            <section>
              <h2>Frequently asked questions</h2>
              {guide.faqs.map((f) => (
                <div key={f.question}>
                  <h3>{f.question}</h3>
                  <p>{f.answer}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </article>

      <section className="mv-section mv-section--alt">
        <div className="mv-wrap">
          <h2 className="mv-h2">More guides</h2>
          <div className="mv-grid mv-mt-l">
            {others.map((g) => (
              <Link key={g.slug} href={`/erp/guides/${g.slug}`} className="mv-card mv-card--hover" style={{ background: "#F5F1E8" }}>
                <div className="mv-h4">{g.title}</div>
                <div className="mv-small" style={{ marginTop: "10px" }}>{g.readMinutes} min read <span aria-hidden="true">→</span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
    </>
  );
}
