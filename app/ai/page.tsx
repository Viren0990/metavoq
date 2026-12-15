import Link from "next/link";
import AiDemo from "@/components/site/AiDemo";
import WaitlistForm from "@/components/site/WaitlistForm";
import { CrossSell, JsonLd, PageHero, SectionHead } from "@/components/site/ui";
import { aiSoftwareJsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metavoq AI — AI for Jewellers, Trained for Precious Metal (Coming Soon)",
  description:
    "Coming soon: Metavoq AI is an AI for jewellers, trained specifically for precious metal and jewellery and connected to Metavoq ERP: purity and hallmarks, quotes with making charges and GST, karigar loss analysis, answers from your own data.",
  path: "/ai",
  keywords: ["AI for jewellers", "jewellery AI", "AI for jewellery business", "gold jewellery AI assistant", "jewellery ERP AI"],
});

const capabilities = [
  { n: "A.01", title: "Understands purity & hallmarks", text: "Karat and fineness, 916 and 22K, BIS hallmarking and HUID — it speaks carat, tunch and wastage." },
  { n: "A.02", title: "Quotes with making & tax", text: "Metal value at today’s rate from your ERP, making charges and GST — drafted as a quote, ready to send or convert to an invoice." },
  { n: "A.03", title: "Karigar loss analysis", text: "Compares issued and received fine weight across jobs, ranks karigars by loss and flags anyone above your allowed wastage." },
  { n: "A.04", title: "Answers from your own data", text: "Connected to Metavoq ERP, so its answers come from your own stock, sales and karigars." },
];

export default function AiPage() {
  return (
    <>
      <JsonLd data={[aiSoftwareJsonLd(), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Metavoq AI", path: "/ai" }])]} />
      <PageHero
        eyebrow="04 — Metavoq AI"
        badge={<span className="mv-badge mv-badge--soon">Coming soon</span>}
        title={<>An AI fluent in the <span className="mv-gold">language of gold.</span></>}
        lede="Trained specifically for precious metal and jewellery. It understands purity, making charges, wastage and hallmarking — and it will work on your own business data."
      >
        <div style={{ width: "100%", maxWidth: "560px" }}><WaitlistForm id="wait-ai-hero" product="ai" /></div>
        <a href="#demo" className="mv-btn mv-btn--ghost">See how it answers</a>
      </PageHero>

      <section id="demo" className="mv-section mv-section--alt" style={{ borderTop: "none" }}>
        <div className="mv-wrap">
          <SectionHead center eyebrow="Ask your business anything" title="In the language of the trade." />
          <div className="mv-mt-l"><AiDemo /></div>
        </div>
      </section>

      <section className="mv-section">
        <div className="mv-wrap">
          <SectionHead eyebrow="Domain intelligence" title="Not general chat. Trained for the trade." />
          <div className="mv-hairgrid mv-mt-l">
            {capabilities.map((c) => (
              <div key={c.n}><div className="mv-num">{c.n}</div><h3 className="mv-h4" style={{ marginTop: "22px" }}>{c.title}</h3><p className="mv-small">{c.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="mv-section mv-section--alt">
        <div className="mv-wrap mv-split" style={{ alignItems: "center" }}>
          <SectionHead
            eyebrow="Connected to Metavoq ERP"
            title={<>Pair Metavoq AI with <span className="mv-gold">Metavoq ERP.</span></>}
            lede="Metavoq AI reads the same ledger of metal as your ERP — stock, sales, karigar jobs and today’s rates — so you can ask in plain words and get answers about your own business."
          />
          <div className="mv-row">
            <Link href="/erp" className="mv-btn">Explore the ERP <span aria-hidden="true">→</span></Link>
            <a href="#wait-ai-hero" className="mv-btn mv-btn--ghost">Join the waitlist</a>
          </div>
        </div>
      </section>

      <CrossSell current="ai" title="One ledger of metal, one intelligence" />
    </>
  );
}
