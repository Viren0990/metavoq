import Link from "next/link";
import { ContactSection, JsonLd } from "@/components/site/ui";
import { CONTACT } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Free Jewellery Software Demo",
  description:
    "Book a free demo of Metavoq ERP jewellery software on your own stock, karigars and counters. Call +91 93711 23699, WhatsApp us or email info@metavoq.com.",
  path: "/contact",
});

export default function ContactPage() {
  const a = CONTACT.address;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <ContactSection
        headingLevel="h1"
        eyebrow="Contact · Book a demo"
        title={<>Bring your business <span className="mv-gold">into the light.</span></>}
        lede="See Metavoq on your own stock, your own karigars and your own counters."
      />
      <section className="mv-section mv-section--alt">
        <div className="mv-wrap">
          <div className="mv-hairgrid">
            <div><div className="mv-eyebrow">Phone</div><p className="mv-h4" style={{ marginTop: "16px" }}><a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a></p></div>
            <div><div className="mv-eyebrow">WhatsApp</div><p className="mv-h4" style={{ marginTop: "16px" }}><a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">Chat with us</a></p></div>
            <div><div className="mv-eyebrow">Email</div><p className="mv-h4" style={{ marginTop: "16px" }}><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p></div>
            <div>
              <div className="mv-eyebrow">Office</div>
              <address className="mv-small" style={{ fontStyle: "normal", marginTop: "16px" }}>
                {a.streetAddress},<br />{a.addressLocality}, {a.addressRegion} {a.postalCode}, India
              </address>
              <Link href="/erp/jewellery-software-pune" className="mv-inline-link mv-small" style={{ display: "inline-block", marginTop: "12px" }}>Jewellery software in Pune <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
