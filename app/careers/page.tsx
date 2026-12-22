import { PageHero } from "@/components/site/ui";
import { CONTACT } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers — Jewellery Software Jobs in Pune",
  description: "Work on software for the precious metal and jewellery trade at METAVOQ in Pune. Send us your CV.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={<>Build software for the <span className="mv-gold">jewellery trade.</span></>}
        lede="METAVOQ builds jewellery software, design and AI tools for jewellers in India, from our office in Pune."
      >
        <a href={`mailto:${CONTACT.email}?subject=Careers%20at%20METAVOQ`} className="mv-btn">Send us your CV <span aria-hidden="true">→</span></a>
      </PageHero>
      <section className="mv-section mv-section--alt" style={{ borderTop: "none" }}>
        <div className="mv-wrap mv-narrow mv-text">
          <p>We don&apos;t have open roles listed right now. If you would like to work with us, email your CV to{" "}
            <a className="mv-inline-link" href={`mailto:${CONTACT.email}?subject=Careers%20at%20METAVOQ`}>{CONTACT.email}</a> with a few lines about yourself.</p>
        </div>
      </section>
    </>
  );
}
