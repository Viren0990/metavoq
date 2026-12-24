import type { Metadata } from "next";
import { redirect } from "next/navigation";
import CheckoutForm from "@/components/payments/CheckoutForm";
import { Crumbs } from "@/components/site/ui";
import { findCheckoutPlan } from "@/lib/payments/catalog";
import "@/components/payments/pay.css";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const { plan: slug } = await searchParams;
  const plan = findCheckoutPlan(slug);
  if (!plan) redirect("/erp/pricing");

  return (
    <section className="mv-section" style={{ borderTop: "none", paddingTop: "clamp(40px, 6vw, 72px)" }}>
      <div className="mv-wrap">
        <div style={{ marginBottom: "28px" }}>
          <Crumbs items={[{ name: "Home", href: "/" }, { name: "Pricing", href: "/erp/pricing" }, { name: "Checkout" }]} />
        </div>
        <CheckoutForm plan={plan} />
      </div>
    </section>
  );
}
