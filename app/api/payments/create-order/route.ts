import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { db, NOW } from "@/lib/payments/db";
import { createOrder } from "@/lib/payments/razorpay";
import { findCheckoutPlan, quote } from "@/lib/payments/catalog";

// Ported from dmdgold.com's /api/payments/create-order: same checks, same records.

// Best-effort limit per server instance: 5 orders a minute per IP.
const recent = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 60_000);
  if (hits.length >= 5) return true;
  hits.push(now);
  recent.set(ip, hits);
  return false;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9]{10,15}$/;
const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });
const clip = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

type CustomerRow = { id: string; email: string; phone: string; gstNumber: string | null; address: string | null; city: string | null; state: string | null; pincode: string | null };

/** The checkout page pings this on load so the function is warm when the visitor pays. */
export async function GET() {
  return NextResponse.json({ status: "warm" });
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return fail("Too many requests, please try again later", 429);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Missing required fields");
  }

  const planSlug = typeof body.planSlug === "string" ? body.planSlug : "";
  const name = clip(body.customerName, 100);
  const email = clip(body.customerEmail, 200)?.toLowerCase() ?? null;
  const phone = clip(body.customerPhone, 16);
  const company = clip(body.company, 100);
  if (!planSlug || !name || !email || !phone || !company) return fail("Missing required fields");
  if (!EMAIL.test(email)) return fail("Invalid email format");
  if (!PHONE.test(phone)) return fail("Invalid phone format");
  const details = {
    gstNumber: clip(body.gstNumber, 20)?.toUpperCase() ?? null,
    address: clip(body.address, 300),
    city: clip(body.city, 80),
    state: clip(body.state, 80),
    pincode: clip(body.pincode, 10),
  };

  const offered = findCheckoutPlan(planSlug);
  if (!offered) return fail("Plan not found", 404);

  const pool = db();
  try {
    const { rows: plans } = await pool.query<{ id: string; licensePrice: number }>(
      `select id, "licensePrice" from "Plan" where slug = $1 and "isActive" = true`,
      [planSlug],
    );
    const plan = plans[0];
    if (!plan) return fail("Plan not found", 404);

    const paidBy = async (customerId: string, planId?: string) => {
      const { rows } = await pool.query(
        `select 1 from "Purchase" where "customerId" = $1 and status in ('PAID','ACTIVATED') ${planId ? `and "planId" = $2` : ""} limit 1`,
        planId ? [customerId, planId] : [customerId],
      );
      return rows.length > 0;
    };
    const findBy = async (column: "email" | "phone", value: string) =>
      (await pool.query<CustomerRow>(`select id, email, phone, "gstNumber", address, city, state, pincode from "Customer" where ${column} = $1`, [value])).rows[0];

    // Find or create the customer, with dmdgold.com's rules for phone numbers already on file.
    let customer = await findBy("email", email);
    if (!customer) {
      const byPhone = await findBy("phone", phone);
      if (byPhone) {
        if (await paidBy(byPhone.id)) return fail("This phone number is already associated with an active account.");
        // An earlier checkout that never paid (most likely a typo in the email): take it over.
        customer = byPhone;
      } else {
        const { rows } = await pool.query<CustomerRow>(
          `insert into "Customer" (id, name, email, phone, company, "gstNumber", address, city, state, pincode, "passwordHash", "updatedAt")
           values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,'pending-setup',${NOW})
           returning id, email, phone, "gstNumber", address, city, state, pincode`,
          [crypto.randomUUID(), name, email, phone, company, details.gstNumber, details.address, details.city, details.state, details.pincode],
        );
        customer = rows[0];
      }
    } else {
      if (await paidBy(customer.id, plan.id)) return fail("You already have an active license for this plan.");
      if (customer.phone !== phone) {
        const byPhone = await findBy("phone", phone);
        if (byPhone) {
          if (await paidBy(byPhone.id)) return fail("This new phone number is already associated with another active account.");
          // Free the number from the abandoned record.
          await pool.query(`update "Customer" set phone = $2, "updatedAt" = ${NOW} where id = $1`, [byPhone.id, `abandoned_${Date.now()}_${byPhone.phone}`]);
        }
      }
    }

    // Bring the record up to date with what was typed this time (keep old optional details if left blank).
    await pool.query(
      `update "Customer" set name = $2, email = $3, phone = $4, company = $5,
         "gstNumber" = coalesce($6, "gstNumber"), address = coalesce($7, address), city = coalesce($8, city),
         state = coalesce($9, state), pincode = coalesce($10, pincode), "updatedAt" = ${NOW}
       where id = $1`,
      [customer.id, name, email, phone, company, details.gstNumber, details.address, details.city, details.state, details.pincode],
    );

    // Amounts are always worked out here, never taken from the browser.
    const q = quote(plan.licensePrice, offered.withAccessories ? body.accessories : undefined);

    const order = await createOrder({
      amount: q.total,
      receipt: `rcpt_${Date.now()}`,
      notes: { customerId: customer.id, planId: plan.id, site: "metavoq.com" },
    });

    const client = await pool.connect();
    try {
      await client.query("begin");
      const purchaseId = crypto.randomUUID();
      await client.query(
        `insert into "Purchase" (id, "customerId", "planId", "baseAmount", "taxAmount", "totalAmount", status, "razorpayOrderId", accessories, "updatedAt")
         values ($1,$2,$3,$4,$5,$6,'PENDING',$7,$8,${NOW})`,
        [purchaseId, customer.id, plan.id, q.base, q.tax, q.total, order.id, q.lines.length ? JSON.stringify(q.lines) : null],
      );
      await client.query(
        `insert into "Payment" (id, "customerId", "purchaseId", amount, "razorpayPaymentId", "razorpayOrderId", status, "updatedAt")
         values ($1,$2,$3,$4,$5,$6,'PENDING',${NOW})`,
        [crypto.randomUUID(), customer.id, purchaseId, q.total, `pending_${order.id}`, order.id],
      );
      await client.query("commit");
    } catch (e) {
      await client.query("rollback").catch(() => undefined);
      throw e;
    } finally {
      client.release();
    }

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      customer: { name, email, phone },
    });
  } catch (error) {
    console.error("Create order error:", error);
    return fail("Failed to create order", 500);
  }
}
