import PrivacyBody from "@/components/legal/PrivacyBody";
import { PageHero } from "@/components/site/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy — METAVOQ",
  description:
    "Read the Privacy Policy of METAVOQ. Learn how we collect, use, store, and protect your personal and business information.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={<>Privacy <span className="mv-gold">Policy</span></>}
        lede="Last Updated: 03 June 2026."
      />
      <div className="mv-section" style={{ borderTop: "none" }}>
        <div className="mv-wrap mv-narrow mv-prose">
          <PrivacyBody />
        </div>
      </div>
    </>
  );
}
