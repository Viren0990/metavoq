import MetavoqHome from "@/components/metavoq-home/MetavoqHome";
import { JsonLd } from "@/components/site/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Metavoq Platform: Software, CAD & AI",
  description:
    "The Metavoq platform for the jewellery trade: jewellery software used by 500+ shops today, with jewellery CAD (Metavoq Design) and Metavoq AI coming soon.",
  path: "/platform",
  keywords: ["jewellery software platform", "jewellery CAD software", "AI for jewellers", "software for jewellers", "jewellery software India"],
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Platform", path: "/platform" }])} />
      <MetavoqHome />
    </>
  );
}
