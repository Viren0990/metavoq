import Compliance from "@/components/erp-home/Compliance";
import Contact from "@/components/erp-home/Contact";
import FAQ from "@/components/erp-home/FAQ";
import Features from "@/components/erp-home/Features";
import FounderNote from "@/components/erp-home/FounderNote";
import Hero from "@/components/erp-home/Hero";
import TrustStrip from "@/components/erp-home/TrustStrip";
import ValueStatement from "@/components/erp-home/ValueStatement";
import WhatsAppButton from "@/components/erp-home/WhatsAppButton";
import "@/components/erp-home/erp-home.css";
import { CrossSell, JsonLd } from "@/components/site/ui";
import { erpFaqs } from "@/lib/content/erpHome";
import { breadcrumbJsonLd, erpSoftwareJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metavoq ERP — Jewellery Software for Billing, Inventory & B2B",
  absoluteTitle: true,
  description:
    "Metavoq ERP is jewellery software for billing, inventory, karigar tracking and B2B wholesale orders — built by a jeweller, for jewellers. Trusted by 500+ shops. From ₹6,000/year. Book a free demo.",
  path: "/erp",
  keywords: ["jewellery software", "jewellery software india", "jewellery management software", "jewellery billing software", "jewellery erp", "jewellery ERP software India"],
});

/** The dmdgold.com homepage, carried over section by section in the METAVOQ palette. */
export default function ErpHome() {
  return (
    <div className="erp-legacy">
      <JsonLd data={[erpSoftwareJsonLd(), faqJsonLd(erpFaqs), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Metavoq ERP", path: "/erp" }])]} />
      <Hero />
      <div className="relative z-30 bg-[#F5F1E8]">
        <TrustStrip />
        <ValueStatement />
        <FounderNote />
        <Features />
        <Compliance />
        <Contact />
        <FAQ />
        <CrossSell current="erp" title="Pair Metavoq ERP with Metavoq AI" />
      </div>
      <WhatsAppButton />
    </div>
  );
}
