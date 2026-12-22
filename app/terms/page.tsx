import TermsBody from "@/components/legal/TermsBody";
import { PageHero } from "@/components/site/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions",
  description:
    "Read the Terms & Conditions for the Metavoq jewellery software. Covers licensing, pricing, refund policy, support, and more.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={<>Terms &amp; <span className="mv-gold">Conditions</span></>}
        lede="Metavoq jewellery software. Effective Date: 03 June 2026."
      />
      <div className="mv-section" style={{ borderTop: "none" }}>
        <div className="mv-wrap mv-narrow mv-prose">
          <TermsBody />
        </div>
      </div>
    </>
  );
}
