import { PRICING_PLANS } from "@/lib/site";

/**
 * What can be bought at /checkout, shared by the checkout page and the server. The server always
 * takes the licence price from the database ("Plan" table) and only accepts the slugs below, so
 * old dmdgold.com plans that are still in the database cannot be bought here.
 */

export type CheckoutPlan = { slug: string; name: string; pricePaise: number; priceLabel: string; withAccessories: boolean };

export const CHECKOUT_PLANS: CheckoutPlan[] = [
  ...PRICING_PLANS.map((p) => ({ slug: p.id, name: p.name, pricePaise: p.priceNumber * 100, priceLabel: p.priceLabel, withAccessories: true })),
  // Unlisted ₹5 plan for testing live payments end to end (as on dmdgold.com's /test-payment).
  { slug: "test-payment", name: "Live test plan", pricePaise: 500, priceLabel: "test only", withAccessories: false },
];

export function findCheckoutPlan(slug: string | undefined | null) {
  return CHECKOUT_PLANS.find((p) => p.slug === slug);
}

/** Same list and prices as dmdgold.com. Only hardware is offered at checkout; the e-invoice packs are kept for old orders. */
export const ACCESSORIES = [
  { id: "barcode_printer", name: "Barcode label printer", pricePaise: 2400000, unit: "each", type: "hardware" },
  { id: "barcode_scanner", name: "Barcode scanner", pricePaise: 300000, unit: "each", type: "hardware" },
  { id: "carbon_ribbon", name: "Carbon ribbon roll — 300 m", pricePaise: 200000, unit: "each", type: "hardware" },
  { id: "cricket_bat_labels", name: "Cricket-bat white barcode labels (2,000/roll)", pricePaise: 170000, unit: "per roll", type: "hardware" },
  { id: "einvoice_1000", name: "1,000 e-invoices pack (₹3.00/inv)", pricePaise: 300000, unit: "pack", type: "einvoice" },
  { id: "einvoice_2500", name: "2,500 e-invoices pack (₹2.50/inv)", pricePaise: 625000, unit: "pack", type: "einvoice" },
  { id: "einvoice_5000", name: "5,000 e-invoices pack (₹2.25/inv)", pricePaise: 1125000, unit: "pack", type: "einvoice" },
  { id: "einvoice_10000", name: "10,000 e-invoices pack (₹1.95/inv)", pricePaise: 1950000, unit: "pack", type: "einvoice" },
] as const;

export const HARDWARE = ACCESSORIES.filter((a) => a.type === "hardware");

export const GST_RATE = 0.18;
export const MAX_QTY = 20;

export type AccessoryLine = { id: string; name: string; quantity: number; unitPricePaise: number; totalPricePaise: number };

/** Licence + chosen hardware + 18% GST, all in paise. Unknown items and bad quantities are dropped. */
export function quote(licensePaise: number, selected: unknown) {
  const lines: AccessoryLine[] = [];
  if (selected && typeof selected === "object") {
    for (const [id, qty] of Object.entries(selected as Record<string, unknown>)) {
      const item = HARDWARE.find((a) => a.id === id);
      if (!item || typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) continue;
      lines.push({ id: item.id, name: item.name, quantity: qty, unitPricePaise: item.pricePaise, totalPricePaise: item.pricePaise * qty });
    }
  }
  const base = licensePaise + lines.reduce((sum, l) => sum + l.totalPricePaise, 0);
  const tax = Math.round(base * GST_RATE);
  return { lines, base, tax, total: base + tax };
}

export function rupees(paise: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(paise / 100);
}
