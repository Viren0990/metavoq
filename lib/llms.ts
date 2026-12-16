/**
 * Plain-text summaries of the site for AI assistants and crawlers (/llms.txt and /llms-full.txt).
 * Everything is generated from the same content the pages render, so it can never drift from the site
 * or claim more than the site does.
 */
import { erpFaqs } from "./content/erpHome";
import { featurePages } from "./content/featurePages";
import { guides, type GuideBlock } from "./content/guides";
import { CONTACT, FOUNDER, PRICING_PLANS, SITE_URL, TRUST_STATS } from "./site";

const url = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);
const addr = CONTACT.address;
const ADDRESS = `${addr.streetAddress}, ${addr.addressLocality}, ${addr.addressRegion} ${addr.postalCode}, India`;

const ABOUT = [
  "METAVOQ makes software for the precious metal and jewellery industry in India. It is based in Wagholi, Pune.",
  `It was founded by ${FOUNDER.name}, who spent 25+ years in the Indian jewellery trade before building the software he wished he had as a jeweller.`,
  "Products:",
  "- Metavoq ERP (available now): jewellery ERP and billing software for retail showrooms, wholesalers and manufacturers.",
  "- Metavoq Design (coming soon): jewellery CAD software with metal-weight estimates by alloy and purity.",
  "- Metavoq AI (coming soon): an AI assistant trained for the jewellery trade, connected to Metavoq ERP data.",
  `Key facts: ${TRUST_STATS.map((s) => `${s.number} ${s.label.toLowerCase()}`).join("; ")}.`,
].join("\n");

const PRICING = PRICING_PLANS.map(
  (p) => `- ${p.name} — ${p.price} ${p.priceLabel} (${p.amc.toLowerCase()}). For: ${p.badge.toLowerCase()}. Includes: ${p.features.join("; ")}.`,
).join("\n");

const CONTACT_TEXT = [
  `- Phone / WhatsApp: ${CONTACT.phoneDisplay}`,
  `- Email: ${CONTACT.email}`,
  `- Address: ${ADDRESS}`,
  `- Free demo: ${url("/contact")}`,
].join("\n");

export function llmsTxt() {
  return `# METAVOQ — Jewellery software for India

> METAVOQ builds software for jewellers. Metavoq ERP is jewellery ERP and billing software for Indian jewellery retailers, wholesalers and manufacturers: GST billing and e-invoicing, HUID hallmark and barcode stock tracking, karigar gold tracking, custom orders, CRM and a B2B wholesale order app. Plans start at ₹6,000 per year. Metavoq Design (jewellery CAD) and Metavoq AI are coming soon.

${ABOUT}

## Metavoq ERP

- [Metavoq ERP overview](${url("/erp")}): what the jewellery ERP does, for retailers and wholesalers.
- [All features](${url("/erp/features")}): every module of Metavoq ERP.
- [Pricing](${url("/erp/pricing")}): Retailer Edition ₹6,000/year, Wholesaler Edition ₹12,000/year.
${featurePages.map((p) => `- [${p.navLabel}](${url(p.path)}): ${p.description}`).join("\n")}

## Pricing

${PRICING}

## Guides for jewellers

${guides.map((g) => `- [${g.title}](${url(`/erp/guides/${g.slug}`)}): ${g.summary}`).join("\n")}

## Coming soon

- [Metavoq Design](${url("/design")}): jewellery CAD software, coming soon. Waitlist open.
- [Metavoq AI](${url("/ai")}): an AI for jewellers, coming soon. Waitlist open.

## Company

- [About METAVOQ](${url("/about")}): founder story.
- [Contact and free demo](${url("/contact")})

${CONTACT_TEXT}

## Optional

- [Full text of the guides, feature pages and FAQs](${url("/llms-full.txt")})
`;
}

const blockText = (b: GuideBlock): string => {
  switch (b.type) {
    case "p":
    case "callout":
      return b.text;
    case "ul":
      return b.items.map((i) => `- ${i}`).join("\n");
    case "ol":
      return b.items.map((i, n) => `${n + 1}. ${i}`).join("\n");
    case "table":
      return [`| ${b.head.join(" | ")} |`, `| ${b.head.map(() => "---").join(" | ")} |`, ...b.rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
  }
};

const faqText = (faqs: readonly { question: string; answer: string }[]) => faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n");

export function llmsFullTxt() {
  const features = featurePages
    .map(
      (p) => `### ${p.title}
URL: ${url(p.path)}

${p.intro}

What you get:
${p.benefits.map((b) => `- ${b.title}: ${b.text}`).join("\n")}

How it works:
${p.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

${faqText(p.faqs)}`,
    )
    .join("\n\n");

  const guideText = guides
    .map(
      (g) => `### ${g.title}
URL: ${url(`/erp/guides/${g.slug}`)}
Author: ${FOUNDER.name}, ${FOUNDER.role}. Updated ${g.updated}.

Short answer: ${g.summary}

${g.sections.map((s) => `#### ${s.heading}\n\n${s.blocks.map(blockText).join("\n\n")}`).join("\n\n")}

${faqText(g.faqs)}`,
    )
    .join("\n\n");

  return `# METAVOQ — full reference

${ABOUT}

## Contact

${CONTACT_TEXT}

## Metavoq ERP pricing

${PRICING}

## Metavoq ERP — frequently asked questions

${faqText(erpFaqs)}

## Metavoq ERP features

${features}

## Guides for jewellers

${guideText}
`;
}
