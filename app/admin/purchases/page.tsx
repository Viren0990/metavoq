import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/lib/payments/db";
import { rupees, type AccessoryLine } from "@/lib/payments/catalog";
import { statusClass, statusLabel, when } from "@/lib/payments/admin";

const FILTERS = [
  { key: "", label: "All" },
  { key: "paid", label: "Paid", statuses: ["PAID", "ACTIVATED"] },
  { key: "pending", label: "Not paid", statuses: ["PENDING"] },
  { key: "failed", label: "Failed", statuses: ["FAILED", "CANCELLED"] },
  { key: "refunded", label: "Refunded", statuses: ["REFUNDED"] },
];

type Row = {
  id: string; createdAt: Date; razorpayOrderId: string | null; totalAmount: number; status: string; accessories: AccessoryLine[] | null;
  plan: string; customer: string; email: string; phone: string; company: string | null; method: string | null;
};

export default async function AdminPurchases({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  await connection();
  const { status = "", q = "" } = await searchParams;
  const filter = FILTERS.find((f) => f.key === status) ?? FILTERS[0];
  const search = q.trim().slice(0, 100);

  const where: string[] = [];
  const params: unknown[] = [];
  if (filter.statuses) { params.push(filter.statuses); where.push(`p.status::text = any($${params.length})`); }
  if (search) {
    params.push(`%${search}%`);
    where.push(`(c.name ilike $${params.length} or c.email ilike $${params.length} or c.phone ilike $${params.length} or c.company ilike $${params.length} or p."razorpayOrderId" ilike $${params.length})`);
  }
  const { rows } = await db().query<Row>(
    `select p.id, p."createdAt", p."razorpayOrderId", p."totalAmount", p.status, p.accessories,
            pl.name as plan, c.name as customer, c.email, c.phone, c.company,
            (select pay."razorpayMethod" from "Payment" pay where pay."purchaseId" = p.id order by pay."createdAt" desc limit 1) as method
     from "Purchase" p join "Plan" pl on pl.id = p."planId" join "Customer" c on c.id = p."customerId"
     ${where.length ? `where ${where.join(" and ")}` : ""}
     order by p."createdAt" desc limit 500`,
    params,
  );

  const link = (key: string) => {
    const sp = new URLSearchParams();
    if (key) sp.set("status", key);
    if (search) sp.set("q", search);
    const s = sp.toString();
    return `/admin/purchases${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <h1 className="mv-h2" style={{ marginBottom: "28px" }}>Purchases</h1>
      <div className="mv-admin-bar">
        <nav className="mv-admin-filters" aria-label="Filter by status">
          {FILTERS.map((f) => <Link key={f.key} href={link(f.key)} aria-current={f.key === filter.key ? "true" : undefined}>{f.label}</Link>)}
        </nav>
        <form className="mv-admin-search" action="/admin/purchases" role="search">
          {filter.key && <input type="hidden" name="status" value={filter.key} />}
          <label htmlFor="pq" className="mv-sr">Search purchases</label>
          <input id="pq" name="q" defaultValue={search} placeholder="Name, phone, email, order ID" className="mv-input" />
          <button className="mv-btn mv-btn--ghost" type="submit">Search</button>
        </form>
      </div>

      <div className="mv-table-wrap" style={{ margin: 0 }}>
        <table className="mv-admin-table">
          <thead><tr><th>Date</th><th>Customer</th><th>Plan</th><th>Amount</th><th>Status</th><th>Order ID</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="mv-admin-muted" style={{ whiteSpace: "nowrap" }}>{when(r.createdAt)}</td>
                <td>
                  <div>{r.customer}</div>
                  <div className="mv-admin-muted">{[r.company, r.phone, r.email].filter(Boolean).join(" · ")}</div>
                </td>
                <td>
                  {r.plan}
                  {Array.isArray(r.accessories) && r.accessories.length > 0 && (
                    <div>{r.accessories.map((a, i) => <span key={i} className="mv-admin-chip">+ {a.quantity} × {a.name}</span>)}</div>
                  )}
                </td>
                <td style={{ whiteSpace: "nowrap" }}>{rupees(r.totalAmount)}{r.method && <div className="mv-admin-muted">{r.method}</div>}</td>
                <td><span className={statusClass(r.status)}>{statusLabel(r.status)}</span></td>
                <td className="mv-admin-mono">{r.razorpayOrderId ?? "—"}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="mv-admin-muted">No purchases found.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="mv-small" style={{ marginTop: "16px" }}>{rows.length} shown{rows.length === 500 ? " (latest 500)" : ""}. “Not paid” means the checkout was started but the payment was never completed.</p>
    </>
  );
}
