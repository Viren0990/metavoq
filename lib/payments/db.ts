import { Pool, types } from "pg";

/**
 * The same Postgres database (Neon) that dmdgold.com uses, so purchases from both sites land in
 * one place. Tables and columns were created by Prisma on dmdgold.com: "Customer", "Plan",
 * "Purchase" and "Payment", with camelCase column names. This site never changes their structure.
 *
 * Prisma fills two things in itself that the database does not: `id` (a UUID) and `updatedAt`.
 * Every insert here passes both, and every update sets "updatedAt".
 */

// Timestamps are stored without a time zone, in UTC (as Prisma writes them). Read them as UTC
// whatever time zone the server runs in.
types.setTypeParser(1114, (v) => new Date(v.replace(" ", "T") + "Z"));

/** Current UTC time, for timestamp columns. */
export const NOW = `(now() at time zone 'utc')`;

const globalForPg = globalThis as unknown as { mvPool?: Pool };

export function db(): Pool {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
  globalForPg.mvPool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 3 });
  return globalForPg.mvPool;
}
