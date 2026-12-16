import { ContactSection, CrossSell, JsonLd, PageHero } from "@/components/site/ui";
import { CHECKOUT_URL, PRICING_PLANS, SHOW_CHECKOUT } from "@/lib/site";
import { breadcrumbJsonLd, erpSoftwareJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jewellery Software Price — From ₹6,000/year",
  description:
    "Metavoq ERP pricing: Retailer Edition ₹6,000/year and Wholesaler Edition ₹12,000/year, full support included. Compare both editions and book a free demo.",
  path: "/erp/pricing",
  keywords: ["jewellery software price", "jewellery billing software price", "jewellery ERP pricing", "jewellery software India price"],
});

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[erpSoftwareJsonLd(), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Metavoq ERP", path: "/erp" }, { name: "Pricing", path: "/erp/pricing" }])]} />
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Metavoq ERP", href: "/erp" }, { name: "Pricing" }]}
        eyebrow="Simple & Transparent Pricing"
        title={<>Choose Your <span className="mv-gold">Edition</span></>}
        lede="Complete jewellery shop software — billing, stock, schemes, hallmarking & more. Pick the plan that fits your business model."
      />

      <section className="mv-section mv-section--alt" style={{ borderTop: "none" }}>
        <div className="mv-wrap">
          <div className="mv-grid mv-grid--wide" style={{ alignItems: "stretch" }}>
            {PRICING_PLANS.map((p) => (
              <article key={p.id} className="mv-price-card" aria-labelledby={`plan-${p.id}`}>
                <span className="mv-badge mv-badge--line" style={{ alignSelf: "flex-start" }}>{p.badge}</span>
                <h2 id={`plan-${p.id}`} className="mv-h3" style={{ marginTop: "24px", fontSize: "clamp(22px, 2.2vw, 30px)" }}>{p.name}</h2>
                <p className="mv-small" style={{ margin: "8px 0 0" }}>{p.tagline}</p>
                <div className="mv-offer">Limited Time Offer</div>
                <p className="mv-was"><s>{p.originalPrice}</s> one-time</p>
                <p className="mv-price">{p.price}<small>{p.priceLabel}</small></p>
                <p className="mv-eyebrow" style={{ marginTop: "16px" }}>{p.amc}</p>
                <ul className="mv-list" style={{ marginTop: "28px", flex: 1 }}>
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                {SHOW_CHECKOUT && (
                  <a href={`${CHECKOUT_URL}?plan=${p.id}`} className="mv-btn" style={{ marginTop: "32px" }}>
                    Buy Now <span className="mv-sr">— {p.name}</span> <span aria-hidden="true">→</span>
                  </a>
                )}
              </article>
            ))}
          </div>
          <p className="mv-small mv-mt mv-center">Prices per year, full support included.</p>
        </div>
      </section>

      <ContactSection />
      <CrossSell current="erp" title="Pair Metavoq ERP with Metavoq AI" />
    </>
  );
}
