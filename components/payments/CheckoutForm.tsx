"use client";

import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { HARDWARE, MAX_QTY, quote, rupees, type CheckoutPlan } from "@/lib/payments/catalog";
import { submitCrmLead } from "@/lib/leads";

// Ported from dmdgold.com's checkout: same fields, same flow (create order → Razorpay popup →
// verify on our server → order page), restyled for Metavoq.

type Fields = { name: string; email: string; phone: string; company: string; gstNumber: string; address: string; city: string; state: string; pincode: string };
type Required = "name" | "email" | "phone" | "company";

const RULES: Record<Required, { test: (v: string) => boolean; message: string }> = {
  name: { test: (v) => v.trim().length >= 2, message: "Please enter your full name." },
  email: { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), message: "Please enter a valid email address, e.g. name@example.com." },
  phone: { test: (v) => /^\+?[0-9]{10,15}$/.test(v), message: "Please enter a valid 10-digit mobile number." },
  company: { test: (v) => v.trim().length >= 2, message: "Please enter your shop or company name." },
};

// Server messages, in plain words.
const FRIENDLY: Record<string, string> = {
  "Missing required fields": "Please fill in all the fields marked *.",
  "Invalid email format": RULES.email.message,
  "Invalid phone format": RULES.phone.message,
  "Plan not found": "This plan is no longer available. Please go back and choose another.",
  "Too many requests, please try again later": "Too many attempts. Please wait a minute and try again.",
  "You already have an active license for this plan.": "You already own this plan. Please check your email for your login details, or call us.",
  "This phone number is already associated with an active account.": "This phone number is already registered with us. Please use a different number or contact support.",
  "This new phone number is already associated with another active account.": "This phone number is already used by another account.",
  "Failed to create order": "Something went wrong on our side. Please try again in a moment.",
  "Payment verification failed": "We couldn't confirm your payment. If money was deducted it will be refunded automatically — please contact us.",
};
const friendly = (m: string) => FRIENDLY[m] ?? m;

type RazorpayResponse = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type RazorpayInstance = { open: () => void; on: (event: string, cb: (r: { error: { description: string } }) => void) => void };
declare global {
  interface Window { Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance }
}

function waitForRazorpay(timeoutMs = 10_000) {
  return new Promise<boolean>((resolve) => {
    if (window.Razorpay) return resolve(true);
    const started = Date.now();
    const t = setInterval(() => {
      if (window.Razorpay) { clearInterval(t); resolve(true); }
      else if (Date.now() - started > timeoutMs) { clearInterval(t); resolve(false); }
    }, 100);
  });
}

export default function CheckoutForm({ plan }: { plan: CheckoutPlan }) {
  const router = useRouter();
  const [f, setF] = useState<Fields>({ name: "", email: "", phone: "", company: "", gstNumber: "", address: "", city: "", state: "", pincode: "" });
  const [touched, setTouched] = useState<Partial<Record<Required, boolean>>>({});
  const [qty, setQty] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Wake the order function while the visitor fills the form, so "Pay" responds at once.
  useEffect(() => { fetch("/api/payments/create-order").catch(() => undefined); }, []);

  const q = quote(plan.pricePaise, qty);
  const hardwarePaise = q.base - plan.pricePaise;

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement>) => setF((p) => ({ ...p, [k]: e.target.value }));
  const errorFor = (k: Required) => (touched[k] && !RULES[k].test(f[k]) ? RULES[k].message : null);
  const bump = (id: string, d: number) => setQty((p) => {
    const n = Math.min(MAX_QTY, Math.max(0, (p[id] ?? 0) + d));
    const next = { ...p };
    if (n) next[id] = n; else delete next[id];
    return next;
  });

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, company: true });
    if (!(Object.keys(RULES) as Required[]).every((k) => RULES[k].test(f[k]))) return;

    setBusy(true);
    setError(null);
    const stop = (message: string) => { setError(friendly(message)); setBusy(false); };

    submitCrmLead({ name: f.name.trim(), email: f.email.trim(), phone: f.phone, company: f.company.trim(), source: "Checkout" });

    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planSlug: plan.slug,
          customerName: f.name, customerEmail: f.email, customerPhone: f.phone, company: f.company,
          gstNumber: f.gstNumber, address: f.address, city: f.city, state: f.state, pincode: f.pincode,
          accessories: plan.withAccessories ? qty : undefined,
        }),
      });
      const order = await res.json().catch(() => ({}));
      if (!res.ok) return stop(order.error || "Failed to create order");

      if (!(await waitForRazorpay()) || !window.Razorpay) {
        return stop("The payment window is taking too long to load. Please check your internet connection and refresh the page.");
      }

      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Metavoq",
        description: `${plan.name} licence`,
        order_id: order.orderId,
        prefill: { name: order.customer.name, email: order.customer.email, contact: order.customer.phone },
        theme: { color: "#80601F" },
        config: { display: { hide: [{ method: "wallet" }, { method: "paylater" }] } },
        modal: { ondismiss: () => stop("Payment cancelled. You can try again when you're ready.") },
        handler: async (r: RazorpayResponse) => {
          setVerifying(true);
          const v = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(r),
          }).catch(() => null);
          if (v?.ok) {
            router.push(`/checkout/success?order_id=${encodeURIComponent(r.razorpay_order_id)}`);
          } else {
            setVerifying(false);
            stop("Payment verification failed");
          }
        },
      });
      rzp.on("payment.failed", (r) => stop(r.error.description));
      rzp.open();
    } catch {
      stop("Failed to create order");
    }
  }

  const field = (k: keyof Fields, label: string, opts: { type?: string; auto?: string; full?: boolean; inputMode?: "tel" | "email" | "numeric" } = {}) => {
    const required = k in RULES;
    const err = required ? errorFor(k as Required) : null;
    return (
      <div className={`mv-field${opts.full ? " mv-field--full" : ""}`}>
        <label htmlFor={`co-${k}`}>{label}{required ? " *" : ""}</label>
        <input
          id={`co-${k}`} name={k} className="mv-input" type={opts.type ?? "text"} value={f[k]} onChange={set(k)}
          onBlur={required ? () => setTouched((p) => ({ ...p, [k]: true })) : undefined}
          autoComplete={opts.auto} inputMode={opts.inputMode} required={required}
          aria-invalid={err ? true : undefined} aria-describedby={err ? `co-${k}-err` : undefined}
          style={k === "gstNumber" ? { textTransform: "uppercase" } : undefined}
        />
        {err && <p id={`co-${k}-err`} className="mv-field-error">{err}</p>}
      </div>
    );
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="afterInteractive" />

      {(busy || verifying) && (
        <div className="mv-pay-overlay" role="status" aria-live="polite">
          <div className="mv-spin" />
          <h2 className="mv-h3" style={{ fontSize: "28px" }}>{verifying ? "Payment received" : "Preparing your order…"}</h2>
          <p className="mv-small" style={{ maxWidth: "340px", margin: 0 }}>
            {verifying ? "Confirming your payment. Please don't close this tab." : "Please wait and don't close or refresh this page."}
          </p>
        </div>
      )}

      <div className="mv-pay">
        <div>
          <Link href="/erp/pricing" className="mv-pay-back">← Back to plans</Link>
          <h1 className="mv-h2">Your details</h1>
          <p className="mv-small" style={{ margin: "12px 0 32px" }}>We use these for your licence and your GST invoice.</p>

          {error && <div className="mv-pay-error" role="alert"><span aria-hidden="true">!</span><span>{error}</span></div>}

          <form className="mv-form" onSubmit={pay} noValidate aria-label="Checkout">
            {field("name", "Full name", { auto: "name" })}
            {field("email", "Email", { type: "email", auto: "email", inputMode: "email" })}
            {field("phone", "Mobile number", { type: "tel", auto: "tel", inputMode: "tel" })}
            {field("company", "Shop / company name", { auto: "organization" })}
            {field("gstNumber", "GST number (optional)")}
            {field("address", "Address (optional)", { auto: "street-address", full: true })}
            {field("city", "City (optional)", { auto: "address-level2" })}
            {field("state", "State (optional)", { auto: "address-level1" })}
            {field("pincode", "Pincode (optional)", { auto: "postal-code", inputMode: "numeric" })}

            {plan.withAccessories && (
              <div className="mv-pay-sub">
                <h3>Barcode hardware (optional)</h3>
                <p className="mv-small" style={{ margin: "8px 0 20px" }}>Printers, scanners and labels that work with Metavoq.</p>
                {HARDWARE.map((a) => {
                  const n = qty[a.id] ?? 0;
                  return (
                    <div key={a.id} className="mv-qty">
                      <div>
                        <div className="mv-qty__name">{a.name}</div>
                        <div className="mv-qty__price">{rupees(a.pricePaise)} {a.unit}</div>
                      </div>
                      <div className="mv-qty__ctl">
                        <button type="button" className="mv-qty__btn" onClick={() => bump(a.id, -1)} disabled={n === 0} aria-label={`One less ${a.name}`}>−</button>
                        <span className="mv-qty__n" aria-live="polite">{n}</span>
                        <button type="button" className="mv-qty__btn" onClick={() => bump(a.id, 1)} disabled={n >= MAX_QTY} aria-label={`One more ${a.name}`}>+</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mv-field--full" style={{ marginTop: "12px" }}>
              <button type="submit" className="mv-btn" disabled={busy} style={{ width: "100%" }}>
                Pay {rupees(q.total)} <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        </div>

        <aside className="mv-summary" aria-label="Order summary">
          <div className="mv-eyebrow">Order summary</div>
          <p className="mv-summary__plan">{plan.name}</p>
          <ul className="mv-summary__rows">
            <li><span>Software licence ({plan.priceLabel})</span><span>{rupees(plan.pricePaise)}</span></li>
            {hardwarePaise > 0 && <li><span>Barcode hardware</span><span>{rupees(hardwarePaise)}</span></li>}
            <li><span>GST (18%)</span><span>{rupees(q.tax)}</span></li>
          </ul>
          <div className="mv-summary__total"><span className="mv-eyebrow mv-eyebrow--muted">Total</span><strong>{rupees(q.total)}</strong></div>
          <p className="mv-summary__note">
            Paid securely through Razorpay (UPI, cards, net banking). Our team calls you within 24 hours of payment with your login details and onboarding.
          </p>
        </aside>
      </div>
    </>
  );
}
