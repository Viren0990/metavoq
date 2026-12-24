import { NextRequest, NextResponse } from "next/server";
import { db, NOW } from "@/lib/payments/db";
import { verifyWebhookSignature } from "@/lib/payments/razorpay";

// Razorpay → metavoq.com/api/webhooks/razorpay (events: payment.captured, payment.failed).
// Ported from dmdgold.com. Razorpay sends every event on the account to every webhook, and both
// sites share one database, so each update only runs if the record is not already in that state.

type RzpPayment = { id: string; order_id: string; amount: number; method?: string; error_description?: string };

export async function POST(req: NextRequest) {
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature");
  try {
    if (!signature || !verifyWebhookSignature(raw, signature)) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 400 });
    }
  } catch (error) {
    console.error("Webhook not configured:", error);
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  try {
    const event = JSON.parse(raw) as { id?: string; event: string; payload?: { payment?: { entity?: RzpPayment } } };
    const payment = event.payload?.payment?.entity;
    const eventId = event.id ?? req.headers.get("x-razorpay-event-id");
    if (!payment?.order_id) return NextResponse.json({ success: true });

    const pool = db();
    const { rows } = await pool.query<{ id: string; purchaseId: string; status: string; webhookEventId: string | null }>(
      `select id, "purchaseId", status, "webhookEventId" from "Payment" where "razorpayOrderId" = $1 limit 1`,
      [payment.order_id],
    );
    const row = rows[0];
    // Not one of ours (another site or app on the same Razorpay account), or already handled.
    if (!row || (eventId && row.webhookEventId === eventId)) return NextResponse.json({ success: true });

    if (event.event === "payment.captured") {
      const updated = await pool.query(
        `update "Payment" set status = 'CAPTURED', "capturedAt" = coalesce("capturedAt", ${NOW}), "razorpayPaymentId" = $2,
           "razorpayMethod" = $3, "webhookVerified" = true, "webhookEventId" = $4, "updatedAt" = ${NOW}
         where id = $1 and status <> 'CAPTURED'`,
        [row.id, payment.id, payment.method ?? null, eventId],
      );
      if (updated.rowCount) {
        await pool.query(
          `update "Purchase" set status = 'PAID', "amountPaid" = $2, "activatedAt" = coalesce("activatedAt", ${NOW}), "updatedAt" = ${NOW}
           where id = $1 and status not in ('PAID','ACTIVATED','REFUNDED')`,
          [row.purchaseId, payment.amount],
        );
      } else {
        // Already captured by the checkout page: just note that the webhook confirmed it.
        await pool.query(`update "Payment" set "webhookVerified" = true, "updatedAt" = ${NOW} where id = $1`, [row.id]);
      }
    } else if (event.event === "payment.failed") {
      const updated = await pool.query(
        `update "Payment" set status = 'FAILED', "failureReason" = $2, "webhookVerified" = true, "webhookEventId" = $3, "updatedAt" = ${NOW}
         where id = $1 and status not in ('FAILED','CAPTURED','REFUNDED')`,
        [row.id, payment.error_description || "Payment failed", eventId],
      );
      if (updated.rowCount) {
        await pool.query(
          `update "Purchase" set status = 'FAILED', "updatedAt" = ${NOW} where id = $1 and status = 'PENDING'`,
          [row.purchaseId],
        );
      }
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    // Unique clash on webhookEventId: the other site's webhook handled this event first.
    if ((error as { code?: string }).code === "23505") return NextResponse.json({ success: true });
    console.error("Webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
