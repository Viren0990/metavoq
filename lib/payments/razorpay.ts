import crypto from "crypto";

/**
 * Razorpay, server side only. Same account and keys as dmdgold.com (keys work across all the
 * account's websites). Talks to the REST API directly, so no SDK is needed.
 */

function keys() {
  const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !secret) throw new Error("Razorpay keys are not set");
  return { keyId, secret };
}

async function api<T>(path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const { keyId, secret } = keys();
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    method: init?.method ?? "GET",
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${secret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: init?.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Razorpay ${path} failed (${res.status}): ${detail.slice(0, 300)}`);
  }
  return res.json() as Promise<T>;
}

export type RazorpayOrder = { id: string; amount: number; currency: string };
export type RazorpayPayment = { id: string; order_id: string; amount: number; status: string; method?: string };

export function createOrder(order: { amount: number; receipt: string; notes: Record<string, string> }) {
  return api<RazorpayOrder>("/orders", { method: "POST", body: { ...order, currency: "INR" } });
}

export function fetchPayment(paymentId: string) {
  return api<RazorpayPayment>(`/payments/${encodeURIComponent(paymentId)}`);
}

function safeEqual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/** The checkout popup's signature: HMAC-SHA256 of "order_id|payment_id" with the key secret. */
export function verifyPaymentSignature(orderId: string, paymentId: string, signature: string) {
  const expected = crypto.createHmac("sha256", keys().secret).update(`${orderId}|${paymentId}`).digest("hex");
  return safeEqual(expected, signature);
}

/** A webhook's signature: HMAC-SHA256 of the raw body with this site's webhook secret. */
export function verifyWebhookSignature(rawBody: string, signature: string) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) throw new Error("RAZORPAY_WEBHOOK_SECRET is not set");
  const expected = crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
  return safeEqual(expected, signature);
}
