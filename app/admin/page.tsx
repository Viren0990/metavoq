import Link from "next/link";
import { connection } from "next/server";
import { db } from "@/lib/payments/db";
import { rupees } from "@/lib/payments/catalog";
import { statusClass, statusLabel, when } from "@/lib/payments/admin";

export default async function AdminOverview() {
  await connection();
  const pool = db();
  const [stats, latest] = await Promise.all([
    pool.query<{ revenue: string | null; paid: string; unpaid: string; customers: string }>(`
      select
        (select sum("totalAmount") from "Purchase" where status in ('PAID','ACTIVATED')) as revenue,
        (select count(*) from "Purchase" where status in ('PAID','ACTIVATED')) as paid,
        (select count(*) from "Purchase" where status not in ('PAID','ACTIVATED')) as unpaid,
        (select count(*) from "Customer") as customers`),
    pool.query<{ id: string; createdAt: Date; status: string; totalAmount: number; plan: string; customer: string; company: string | null }>(`
      select p.id, p."createdAt", p.status, p."totalAmount", pl.name as plan, c.name as customer, c.company
      from "Purchase" p join "Plan" pl on pl.id = p."planId" join "Customer" c on c.id = p."customerId"
      where p.status in ('PAID','ACTIVATED') order by p."createdAt" desc limit 5`),
  ]);
  const s = stats.rows[0];

  return (
    <>
      <h1 className="mv-h2" style={{ marginBottom: "28px" }}>Overview</h1>
      <div className="mv-admin-stats">
        <div className="mv-admin-stat"><div>Total revenue</div><div>{rupees(Number(s.revenue ?? 0))}</div></div>
        <div className="mv-admin-stat"><div>Paid orders</div><div>{s.paid}</div></div>
        <div className="mv-admin-stat"><div>Customers</div><div>{s.customers}</div></div>
        <div className="mv-admin-stat"><div>Not paid / failed</div><div>{s.unpaid}</div></div>
      </div>

      <div className="mv-admin-bar" style={{ marginTop: "48px" }}>
        <h2 className="mv-h3" style={{ fontSize: "26px" }}>Latest paid orders</h2>
        <Link href="/admin/purchases" className="mv-inline-link">All purchases →</Link>
      </div>
      <div className="mv-table-wrap" style={{ margin: 0 }}>
        <table className="mv-admin-table">
          <thead><tr><th>Date</th><th>Customer</th><th>Plan</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>
            {latest.rows.map((r) => (
              <tr key={r.id}>
                <td className="mv-admin-muted">{when(r.createdAt)}</td>
                <td>{r.customer}{r.company && <div className="mv-admin-muted">{r.company}</div>}</td>
                <td>{r.plan}</td>
                <td>{rupees(r.totalAmount)}</td>
                <td><span className={statusClass(r.status)}>{statusLabel(r.status)}</span></td>
              </tr>
            ))}
            {latest.rows.length === 0 && <tr><td colSpan={5} className="mv-admin-muted">No paid orders yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
