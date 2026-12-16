import MetavoqHome from "@/components/metavoq-home/MetavoqHome";
import { JsonLd } from "@/components/site/ui";
import { organizationJsonLd, pageMetadata, websiteJsonLd } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Jewellery Software & ERP for Jewellers in India | METAVOQ",
  absoluteTitle: true,
  description:
    "Jewellery software used by 500+ shops: GST billing, HUID stock, karigar gold tracking and B2B orders from ₹6,000/year. Jewellery CAD and AI coming soon.",
  path: "/",
  keywords: ["jewellery software", "jewelry software", "jewellery software India", "software for jewellers", "jewellery ERP software", "jewellery billing software", "gold billing software", "jewellery shop software", "jewellery CAD software", "AI for jewellers"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
      <MetavoqHome />
    </>
  );
}
