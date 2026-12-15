import MetavoqHome from "@/components/metavoq-home/MetavoqHome";
import { JsonLd } from "@/components/site/ui";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "METAVOQ — Jewellery ERP, CAD & AI for the precious metal trade",
  absoluteTitle: true,
  description:
    "Metavoq is jewellery software trusted by 500+ shops: jewellery ERP software for retailers and wholesalers, with jewellery CAD and an AI trained for precious metal coming soon.",
  path: "/",
  keywords: ["jewellery software", "jewellery ERP software India", "jewellery billing software", "jewellery CAD software", "AI for jewellers"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <MetavoqHome />
    </>
  );
}
