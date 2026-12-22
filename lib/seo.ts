import type { Metadata } from "next";
import { CONTACT, FOUNDER, PRICING_PLANS, SITE_URL, SOCIAL_LINKS } from "./site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  /** Use the title as-is instead of appending "| METAVOQ". */
  absoluteTitle?: boolean;
  noindex?: boolean;
  type?: "website" | "article";
};

export function pageMetadata({ title, description, path, keywords, absoluteTitle, noindex, type = "website" }: PageMeta): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "METAVOQ", type, locale: "en_IN" },
    twitter: { card: "summary_large_image", title, description },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}

export const abs = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

export function faqJsonLd(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: abs(it.path) })),
  };
}

const ADDRESS = { "@type": "PostalAddress", ...CONTACT.address };

/** Stable ids so every page's structured data points at the same organisation and website. */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
const PUBLISHER = { "@type": "Organization", "@id": ORG_ID, name: "METAVOQ", url: SITE_URL };

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "METAVOQ",
    alternateName: ["Metavoq", "Metavoq jewellery software", "Metavoq ERP"],
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: PUBLISHER,
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "METAVOQ",
    alternateName: "Metavoq",
    url: SITE_URL,
    logo: abs("/metavoq-logo.png"),
    description: "Software for the precious metal and jewellery industry, built in Pune: the Metavoq jewellery software, Metavoq Design and Metavoq AI.",
    email: CONTACT.email,
    telephone: CONTACT.phoneSchema,
    address: ADDRESS,
    founder: { "@type": "Person", name: FOUNDER.name, jobTitle: FOUNDER.role, url: abs("/about") },
    areaServed: { "@type": "Country", name: "India" },
    knowsAbout: [
      "Jewellery software",
      "Jewellery ERP",
      "Jewellery billing and GST e-invoicing",
      "HUID hallmark tracking",
      "Karigar gold tracking",
      "Jewellery CAD",
      "AI for jewellers",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: CONTACT.phoneSchema,
      email: CONTACT.email,
      contactType: "sales",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [SOCIAL_LINKS.facebook, SOCIAL_LINKS.instagram],
  };
}

export function erpSoftwareJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Metavoq",
    alternateName: ["Metavoq jewellery software", "Metavoq ERP"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Jewellery ERP software",
    operatingSystem: "Web",
    url: abs("/"),
    description:
      "Jewellery ERP software for retailers and wholesalers: GST billing and e-invoicing, HUID and stock tracking, karigar gold tracking, custom orders, CRM and a B2B wholesale order app.",
    featureList: [
      "GST billing and POS with daily gold rate, making charges and wastage",
      "GST e-invoice with IRN and QR code",
      "HUID hallmark tracking, barcode tags and scan-based stock-take",
      "Stock register by gross weight, net weight and purity",
      "Old-gold (URD) purchase and exchange",
      "Karigar gold issue and receipt with fine-gold balance and ghat tracking",
      "Custom order management with karigar job cards and customer receipts",
      "Jewellery CRM with purchase history and birthday offers",
      "B2B wholesale order app and marketplace for retailers",
      "Quotations and purchase records",
    ],
    audience: { "@type": "BusinessAudience", audienceType: "Jewellery retailers, wholesalers and manufacturers in India" },
    offers: PRICING_PLANS.map((p) => ({
      "@type": "Offer",
      name: `Metavoq ${p.name}`,
      description: p.tagline,
      price: p.priceNumber,
      priceCurrency: "INR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: p.priceNumber,
        priceCurrency: "INR",
        unitText: "per year",
        referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "ANN" },
      },
      availability: "https://schema.org/InStock",
      url: abs("/erp/pricing"),
      seller: PUBLISHER,
    })),
    publisher: PUBLISHER,
  };
}

export function aiSoftwareJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Metavoq AI",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "AI assistant for jewellers",
    operatingSystem: "Web",
    url: abs("/ai"),
    description:
      "Coming soon. An AI trained specifically for precious metal and jewellery, connected to Metavoq: purity and hallmark knowledge, quotes with making charges and GST, karigar loss analysis and answers from your own data.",
    publisher: PUBLISHER,
  };
}
