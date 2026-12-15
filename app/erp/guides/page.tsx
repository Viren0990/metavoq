import Link from "next/link";
import { JsonLd, PageHero } from "@/components/site/ui";
import { guides } from "@/lib/content/guides";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Guides for Jewellers — Karigars, HUID, E-Invoice & Orders",
  description:
    "Practical guides for Indian jewellery shops and wholesalers: tracking karigar gold, HUID hallmarking rules, GST e-invoicing, custom orders and switching to software.",
  path: "/erp/guides",
});

export default function GuidesIndex() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Metavoq ERP", path: "/erp" }, { name: "Guides", path: "/erp/guides" }])} />
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Metavoq ERP", href: "/erp" }, { name: "Guides" }]}
        eyebrow="Guides for Jewellers"
        title="Practical answers for running a jewellery business"
        lede="Written from 25+ years in the jewellery trade — karigars, hallmarking, GST, orders and moving from paper to software."
      />
      <section className="mv-section mv-section--alt" style={{ borderTop: "none" }}>
        <div className="mv-wrap">
          <div className="mv-grid">
            {guides.map((g) => (
              <Link key={g.slug} href={`/erp/guides/${g.slug}`} className="mv-card mv-card--hover" style={{ background: "#F5F1E8", display: "flex", flexDirection: "column" }}>
                <span className="mv-eyebrow" style={{ fontSize: "11px" }}>{g.category} · <span style={{ color: "#665E52" }}>{g.readMinutes} min read</span></span>
                <h2 className="mv-h3" style={{ marginTop: "18px" }}>{g.title}</h2>
                <p className="mv-small" style={{ flex: 1 }}>{g.description}</p>
                <span className="mv-arrow-link" style={{ marginTop: "20px", alignSelf: "flex-start" }}>Read guide <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
