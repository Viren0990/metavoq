import { connection } from "next/server";
import { db } from "@/lib/payments/db";
import { when } from "@/lib/payments/admin";

type Row = {
  id: string; createdAt: Date; name: string; email: string; phone: string; company: string | null;
  gstNumber: string | null; city: string | null; state: string | null; paid: string; total: string;
};

export default async function AdminCustomers({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await connection();
  const { q = "" } = await searchParams;
  const search = q.trim().slice(0, 100);
  const params: unknown[] = [];
  let where = "";
  if (search) {
    params.push(`%${search}%`);
    where = `where c.name ilike $1 or c.email ilike $1 or c.phone ilike $1 or c.company ilike $1 or c.city ilike $1 or c."gstNumber" ilike $1`;
  }
  const { rows } = await db().query<Row>(
    `select c.id, c."createdAt", c.name, c.email, c.phone, c.company, c."gstNumber", c.city, c.state,
            count(p.id) filter (where p.status in ('PAID','ACTIVATED')) as paid, count(p.id) as total
     from "Customer" c left join "Purchase" p on p."customerId" = c.id
     ${where}
     group by c.id order by c."createdAt" desc limit 500`,
    params,
  );

  return (
    <>
      <h1 className="mv-h2" style={{ marginBottom: "28px" }}>Customers</h1>
      <div className="mv-admin-bar">
        <p className="mv-small" style={{ margin: 0 }}>Everyone who filled in the checkout form. “Paying” customers have at least one paid order.</p>
        <form className="mv-admin-search" action="/admin/customers" role="search">
          <label htmlFor="cq" className="mv-sr">Search customers</label>
          <input id="cq" name="q" defaultValue={search} placeholder="Name, phone, email, shop, city, GST" className="mv-input" />
          <button className="mv-btn mv-btn--ghost" type="submit">Search</button>
        </form>
      </div>

      <div className="mv-table-wrap" style={{ margin: 0 }}>
        <table className="mv-admin-table">
          <thead><tr><th>Joined</th><th>Name</th><th>Contact</th><th>Business</th><th>Location</th><th>Orders</th></tr></thead>
          <tbody>
            {rows.map((r) => {
              const paying = Number(r.paid) > 0;
              // Numbers freed from abandoned records are stored as "abandoned_<time>_<number>".
              const phone = r.phone.startsWith("abandoned_") ? `${r.phone.split("_").pop()} (old record)` : r.phone;
              return (
                <tr key={r.id}>
                  <td className="mv-admin-muted" style={{ whiteSpace: "nowrap" }}>{when(r.createdAt)}</td>
                  <td>{r.name}</td>
                  <td><div>{phone}</div><div className="mv-admin-muted">{r.email}</div></td>
                  <td>{r.company ?? "—"}{r.gstNumber && <div className="mv-admin-mono">GST {r.gstNumber}</div>}</td>
                  <td>{[r.city, r.state].filter(Boolean).join(", ") || "—"}</td>
                  <td>
                    <span className={paying ? "mv-status mv-status--paid" : "mv-status mv-status--other"}>{paying ? "Paying" : "Lead"}</span>
                    <div className="mv-admin-muted" style={{ marginTop: "4px" }}>{r.paid} paid of {r.total}</div>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && <tr><td colSpan={6} className="mv-admin-muted">No customers found.</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="mv-small" style={{ marginTop: "16px" }}>{rows.length} shown{rows.length === 500 ? " (latest 500)" : ""}.</p>
    </>
  );
}
