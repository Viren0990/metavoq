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
import ErpSubNav from "@/components/site/ErpSubNav";
import { CrossSell, JsonLd } from "@/components/site/ui";
import { erpFaqs } from "@/lib/content/erpHome";
import { erpSoftwareJsonLd, faqJsonLd, organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jewellery Software & ERP for Jewellers in India | METAVOQ",
  absoluteTitle: true,
  description:
    "Jewellery software used by 500+ shops: GST billing, e-invoice, HUID stock, karigar gold tracking, custom orders and a B2B marketplace. From ₹6,000/year.",
  path: "/",
  keywords: ["jewellery software", "jewelry software", "jewellery software India", "software for jewellers", "jewellery ERP software", "jewellery shop software", "jewellery management software", "jewellery inventory software", "jewellery billing software", "gold billing software", "jewellery software for retailers", "jewellery software for wholesalers"],
});

/** Homepage: the jewellery software (the dmdgold.com homepage, carried over in the METAVOQ palette). The brand page lives at /platform. */
export default function Home() {
  return (
    <>
    <ErpSubNav />
    <div className="erp-legacy">
      <JsonLd data={[organizationJsonLd(), websiteJsonLd(), erpSoftwareJsonLd(), faqJsonLd(erpFaqs)]} />
      <Hero />
      <div className="relative z-30 bg-[#FDFAF3]">
        <TrustStrip />
        <ValueStatement />
        <FounderNote />
        <Features />
        <Compliance />
        <Contact />
        <FAQ />
        <CrossSell current="erp" title="Pair Metavoq with Metavoq AI" />
      </div>
      <WhatsAppButton />
    </div>
    </>
  );
}
