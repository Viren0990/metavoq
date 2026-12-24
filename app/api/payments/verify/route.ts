import { NextRequest, NextResponse } from "next/server";
import { db, NOW } from "@/lib/payments/db";
import { fetchPayment, verifyPaymentSignature } from "@/lib/payments/razorpay";

// Called by the checkout page right after the Razorpay popup reports a payment.
// Ported from dmdgold.com's /api/payments/verify. The webhook confirms the same payment as a backup.

export async function POST(req: NextRequest) {
  try {
    const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = await req.json();
    if (typeof orderId !== "string" || typeof paymentId !== "string" || typeof signature !== "string") {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }
    if (!verifyPaymentSignature(orderId, paymentId, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const pool = db();
    const [{ rows }, payment] = await Promise.all([
      pool.query<{ id: string; totalAmount: number }>(`select id, "totalAmount" from "Purchase" where "razorpayOrderId" = $1`, [orderId]),
      fetchPayment(paymentId),
    ]);
    const purchase = rows[0];
    if (!purchase) return NextResponse.json({ error: "Purchase not found" }, { status: 404 });
    if (payment.order_id !== orderId || payment.amount !== purchase.totalAmount) {
      return NextResponse.json({ error: "Amount mismatch" }, { status: 400 });
    }
    // 'authorized' is accepted too: the capture follows and the webhook records it.
    if (payment.status !== "captured" && payment.status !== "authorized") {
      return NextResponse.json({ error: "Payment not captured" }, { status: 400 });
    }

    const client = await pool.connect();
    try {
      await client.query("begin");
      await client.query(
        `update "Purchase" set status = 'PAID', "amountPaid" = "totalAmount", "activatedAt" = coalesce("activatedAt", ${NOW}), "updatedAt" = ${NOW}
         where id = $1 and status not in ('PAID','ACTIVATED','REFUNDED')`,
        [purchase.id],
      );
      await client.query(
        `update "Payment" set "razorpayPaymentId" = $2, "razorpaySignature" = $3, "razorpayMethod" = coalesce("razorpayMethod", $4),
           status = 'CAPTURED', "capturedAt" = coalesce("capturedAt", ${NOW}), "updatedAt" = ${NOW}
         where "razorpayOrderId" = $1 and status not in ('CAPTURED','REFUNDED')`,
        [orderId, paymentId, signature, payment.method ?? null],
      );
      await client.query("commit");
    } catch (e) {
      await client.query("rollback").catch(() => undefined);
      throw e;
    } finally {
      client.release();
    }

    return NextResponse.json({ success: true, razorpayOrderId: orderId });
  } catch (error) {
    console.error("Verify payment error:", error);
    return NextResponse.json({ error: "Failed to verify payment" }, { status: 500 });
  }
}
