import Link from "next/link";
import "@/components/erp-home/erp-home.css";
import PlatformCapabilities from "@/components/erp-home/PlatformCapabilities";
import RetailerFeatures from "@/components/erp-home/RetailerFeatures";
import ServicesScroll from "@/components/erp-home/ServicesScroll";
import WhatsAppButton from "@/components/erp-home/WhatsAppButton";
import { CrossSell, JsonLd } from "@/components/site/ui";
import { featurePages } from "@/lib/content/featurePages";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Features — Retailer & Wholesaler Jewellery Software",
  description:
    "Explore Metavoq ERP's feature-rich jewellery software in two tailored editions — Retailer (billing, inventory, CRM, URD, karigar) and Wholesaler (KYC, cataloging, bulk management, E-invoicing, order tracking). Built for Indian jewellers.",
  path: "/erp/features",
  keywords: ["jewellery software features", "retailer jewellery software", "wholesaler jewellery software", "jewellery inventory management india", "karigar management software", "jewellery GST billing", "B2B jewellery platform", "HUID tracking software", "jewellery POS software india", "jewellery ERP modules"],
});

/** The dmdgold.com /services page: same sections and visuals, in the METAVOQ palette. */
export default function ErpFeaturesPage() {
  return (
    <div className="erp-legacy">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Metavoq ERP", path: "/erp" }, { name: "Features", path: "/erp/features" }])} />

      {/* HEADER */}
      <section className="pt-16 md:pt-24 pb-20 px-6 md:px-12 bg-[#ECE6DA]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#715522] text-xs font-bold tracking-[0.3em] uppercase mb-6">Metavoq ERP features</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#16130F] mb-6 leading-[1.1]">
            Precision Tools for <br />
            <span className="text-[#715522]">Modern</span> Jewellers
          </h1>
          <p className="erp-rise text-[#665E52] max-w-2xl mx-auto text-lg leading-relaxed" style={{ animationDelay: "200ms" }}>
            Explore the full suite of jewellery software modules designed to streamline every aspect of your business — from inventory and billing to karigar management and B2B wholesale.
          </p>
          <nav aria-label="Feature guides" className="erp-rise mt-10 flex flex-wrap justify-center gap-3" style={{ animationDelay: "300ms" }}>
            {featurePages.map((p) => (
              <Link key={p.slug} href={p.path} className="px-4 py-2.5 rounded-full border border-[#C6A87C]/40 bg-[#F5F1E8] text-xs font-bold tracking-wide text-[#16130F] hover:border-[#715522] hover:text-[#715522] transition-colors">
                {p.navLabel}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="bg-[#F5F1E8]">
        <ServicesScroll />
      </div>
      <PlatformCapabilities />
      <RetailerFeatures />
      <CrossSell current="erp" title="Pair Metavoq ERP with Metavoq AI" />
      <WhatsAppButton />
    </div>
  );
}
