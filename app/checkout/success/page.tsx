import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { db } from "@/lib/payments/db";
import { findCheckoutPlan, rupees } from "@/lib/payments/catalog";
import { CONTACT } from "@/lib/site";
import "@/components/payments/pay.css";

export const metadata: Metadata = {
  title: "Order confirmation",
  robots: { index: false, follow: false },
};

type Row = {
  status: string; baseAmount: number; taxAmount: number; totalAmount: number; razorpayOrderId: string;
  planSlug: string; planName: string; customerName: string; company: string | null;
};

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: Promise<{ order_id?: string }> }) {
  const { order_id } = await searchParams;
  if (!order_id || !/^order_[A-Za-z0-9]+$/.test(order_id)) redirect("/erp/pricing");

  const { rows } = await db().query<Row>(
    `select p.status, p."baseAmount", p."taxAmount", p."totalAmount", p."razorpayOrderId",
            pl.slug as "planSlug", pl.name as "planName", c.name as "customerName", c.company
     from "Purchase" p join "Plan" pl on pl.id = p."planId" join "Customer" c on c.id = p."customerId"
     where p."razorpayOrderId" = $1`,
    [order_id],
  );
  const order = rows[0];
  if (!order || order.status === "PENDING") redirect("/erp/pricing");

  const paid = order.status === "PAID" || order.status === "ACTIVATED";
  const planName = findCheckoutPlan(order.planSlug)?.name ?? order.planName;

  return (
    <section className="mv-section" style={{ borderTop: "none", paddingTop: "clamp(48px, 7vw, 96px)" }}>
      <div className="mv-wrap">
        <div className="mv-done">
          <div className={`mv-done__icon${paid ? "" : " mv-done__icon--bad"}`} aria-hidden="true">{paid ? "✓" : "!"}</div>
          <h1 className="mv-h1" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>{paid ? "Welcome to Metavoq" : "There was a problem with your payment"}</h1>
          <p className="mv-lede" style={{ margin: "20px auto 0" }}>
            {paid
              ? "Your payment has been received. Our team will call you within 24 hours with your login details and onboarding schedule."
              : "If money was taken from your account, it will be refunded automatically within 5–7 working days."}
          </p>

          <div className="mv-summary">
            <div className="mv-eyebrow">Order details</div>
            <ul className="mv-summary__rows">
              <li><span>Plan</span><span>{planName}</span></li>
              <li><span>Customer</span><span>{order.customerName}</span></li>
              {order.company && <li><span>Business</span><span>{order.company}</span></li>}
              <li><span>Price</span><span>{rupees(order.baseAmount)}</span></li>
              <li><span>GST (18%)</span><span>{rupees(order.taxAmount)}</span></li>
              <li><span>Order ID</span><span className="mv-admin-mono">{order.razorpayOrderId}</span></li>
              <li><span>Status</span><span>{paid ? "Paid" : order.status.toLowerCase()}</span></li>
            </ul>
            <div className="mv-summary__total"><span className="mv-eyebrow mv-eyebrow--muted">{paid ? "Total paid" : "Total"}</span><strong>{rupees(order.totalAmount)}</strong></div>
          </div>

          <div className="mv-row" style={{ justifyContent: "center", marginTop: "40px", gap: "12px" }}>
            <Link href="/" className="mv-btn">Back to home</Link>
            <a href={CONTACT.whatsapp} className="mv-btn mv-btn--ghost" target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
          <p className="mv-small" style={{ marginTop: "32px" }}>
            Need help? Monday–Saturday, 10 AM – 7 PM: <a className="mv-inline-link" href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a> · <a className="mv-inline-link" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
