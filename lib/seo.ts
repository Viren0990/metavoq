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

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "METAVOQ",
    url: SITE_URL,
    logo: abs("/metavoq-logo.png"),
    description: "Software for the precious metal and jewellery industry, built in Pune: Metavoq ERP, Metavoq Design and Metavoq AI.",
    email: CONTACT.email,
    telephone: CONTACT.phoneSchema,
    address: ADDRESS,
    founder: { "@type": "Person", name: FOUNDER.name },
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
    name: "Metavoq ERP",
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Jewellery ERP software",
    operatingSystem: "Web",
    url: abs("/erp"),
    description:
      "Jewellery ERP software for retailers and wholesalers: GST billing and e-invoicing, HUID and stock tracking, karigar gold tracking, custom orders, CRM and a B2B wholesale order app.",
    offers: PRICING_PLANS.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.priceNumber,
      priceCurrency: "INR",
      url: abs("/erp/pricing"),
    })),
    publisher: { "@type": "Organization", name: "METAVOQ", url: SITE_URL },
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
      "An AI trained specifically for precious metal and jewellery, connected to Metavoq ERP: purity and hallmark knowledge, quotes with making charges and GST, karigar loss analysis and answers from your own data.",
    publisher: { "@type": "Organization", name: "METAVOQ", url: SITE_URL },
  };
}
