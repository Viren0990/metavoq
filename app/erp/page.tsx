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
  title: "Jewellery ERP Software — Billing, Stock & Karigars | METAVOQ",
  absoluteTitle: true,
  description:
    "Jewellery ERP for retailers and wholesalers: GST billing, e-invoice, HUID stock, karigar gold tracking, custom orders and a B2B order app. From ₹6,000/year.",
  path: "/erp",
  keywords: ["jewellery ERP software", "jewellery software", "jewellery shop software", "jewellery management software", "jewellery inventory software", "jewellery billing software", "gold billing software", "jewellery software for retailers", "jewellery software for wholesalers"],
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
