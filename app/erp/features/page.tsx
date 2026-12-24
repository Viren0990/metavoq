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
  title: "Jewellery Software Features — Retail & Wholesale",
  description:
    "Every Metavoq module: billing & POS, GST e-invoice, HUID & barcode stock, URD old-gold exchange, karigar tracking, custom orders, CRM and a B2B marketplace.",
  path: "/erp/features",
  keywords: ["jewellery software features", "retailer jewellery software", "wholesaler jewellery software", "jewellery inventory management india", "karigar management software", "jewellery GST billing", "B2B jewellery platform", "HUID tracking software", "jewellery POS software india", "jewellery ERP modules"],
});

/** The dmdgold.com /services page: same sections and visuals, in the METAVOQ palette. */
export default function ErpFeaturesPage() {
  return (
    <div className="erp-legacy">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Features", path: "/erp/features" }])} />

      {/* HEADER */}
      <section className="pt-16 md:pt-24 pb-20 px-6 md:px-12 bg-[#F6F0E3]">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-[#80601F] text-xs font-bold tracking-[0.3em] uppercase mb-6">Metavoq features</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#1C1813] mb-6 leading-[1.1]">
            Precision Tools for <br />
            <span className="text-[#80601F]">Modern</span> Jewellers
          </h1>
          <p className="erp-rise text-[#665E52] max-w-2xl mx-auto text-lg leading-relaxed" style={{ animationDelay: "200ms" }}>
            Explore the full suite of jewellery software modules designed to streamline every aspect of your business — from inventory and billing to karigar management and B2B wholesale.
          </p>
          {/* Phones: one row to swipe. Larger screens: wrapped. */}
          <nav aria-label="Feature guides" className="erp-rise mt-10 flex md:flex-wrap md:justify-center gap-2 md:gap-3 overflow-x-auto md:overflow-visible -mx-6 px-6 md:mx-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" style={{ animationDelay: "300ms" }}>
            {featurePages.map((p) => (
              <Link key={p.slug} href={p.path} className="shrink-0 whitespace-nowrap px-4 py-2.5 rounded-full border border-[#D6B373]/40 bg-[#FDFAF3] text-xs font-bold tracking-wide text-[#1C1813] hover:border-[#80601F] hover:text-[#80601F] transition-colors">
                {p.navLabel}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="bg-[#FDFAF3]">
        <ServicesScroll />
      </div>
      <PlatformCapabilities />
      <RetailerFeatures />
      <CrossSell current="erp" title="Pair Metavoq with Metavoq AI" />
      <WhatsAppButton />
    </div>
  );
}
