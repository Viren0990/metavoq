/** Site-wide facts. Every number here is carried over from dmdgold.com: do not add new claims. */

export const SITE_URL = "https://metavoq.com";

export const CONTACT = {
  phoneDisplay: "+91 93711 23699",
  phoneHref: "tel:+919371123699",
  phoneSchema: "+91-9371123699",
  email: "info@metavoq.com",
  whatsapp: "https://api.whatsapp.com/send?phone=919371123699",
  address: {
    streetAddress: "Office No-01, Amaryllis Domkhel Rd, Wagholi",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "412207",
    addressCountry: "IN",
  },
};

/** Checkout on metavoq.com (Razorpay, same account as dmdgold.com; metavoq.com is approved on it). */
export const CHECKOUT_URL = "/checkout";
/** Buy Now buttons stay hidden until a test payment has gone through on the live site. Flip to true to show them. */
export const SHOW_CHECKOUT = false;

export const FOUNDER = {
  name: "Dhanaji Macchindra Dabade",
  role: "Founder, METAVOQ",
  photo: "/images/founder.webp",
  quote:
    "I spent 25 years behind the counter, in the karkhana and on the road to wholesale markets. Metavoq is the software I wished I had as a jeweller.",
};

export const TRUST_STATS = [
  { number: "25+", label: "Years of Industry Experience" },
  { number: "500+", label: "Shops Powered" },
  { number: "10M+", label: "Inventory Items Tracked" },
  { number: "24/7", label: "Dedicated Support" },
];

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=61591606260439",
  instagram: "https://www.instagram.com/dmd_goldsoftware/",
};

export const PRICING_PLANS = [
  {
    id: "retailer-edition",
    name: "Retailer Edition",
    badge: "Retail showrooms",
    tagline: "Complete software for jewellery retailers",
    price: "₹6,000",
    priceNumber: 6000,
    originalPrice: "₹60,000",
    priceLabel: "per year",
    amc: "Full Support Included",
    features: [
      "POS billing with gold-rate integration",
      "Stock register — gross / net weight, purity",
      "Barcode tag printing & scan billing",
      "Instant stock-take — scan entire showroom",
      "Hallmarking (HUID) tag tracking",
      "Old-gold exchange & GST invoicing",
      "Customer and Karigar management",
      "Custom orders — karigar job cards & customer receipts",
      "Purchase history — what you bought, from whom",
      "Quotation desk and management",
      "Works with Metavoq barcode printers & scanners",
      "Phone & remote support",
    ],
  },
  {
    id: "wholesaler-edition",
    name: "Wholesaler Edition",
    badge: "Wholesalers & manufacturers",
    tagline: "For wholesalers & manufacturers",
    price: "₹12,000",
    priceNumber: 12000,
    originalPrice: "₹1,20,000",
    priceLabel: "per year",
    amc: "Full Support Included",
    features: [
      "Order booking & GST invoicing",
      "Stock register — gross / net weight, purity",
      "Integrated E-invoice module (IRN & QR code)",
      "E-invoice packs at volume rates",
      "Bulk invoicing & GST reports",
      "Job-work & making-charge management",
      "Customer and Karigar management",
      "Custom orders — karigar job cards & customer receipts",
      "Purchase history — what you bought, from whom",
      "B2B marketplace — receive orders online",
      "Enrol your retailers free on the Metavoq platform",
      "Excel Support & Priority support",
    ],
  },
] as const;
