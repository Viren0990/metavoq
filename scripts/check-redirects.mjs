#!/usr/bin/env node
/**
 * Checks the dmdgold.com → metavoq.com redirects after deploying.
 *   node scripts/check-redirects.mjs
 *
 * For every row in docs/redirect-map.csv (and its trailing-slash and non-www variants) it
 * requests the old URL with redirect: "manual" and reports anything that is not a single
 * 301 to the expected new URL, or whose target does not answer 200 directly.
 * It also checks that the paths kept on dmdgold.com (checkout) are NOT redirected.
 *
 * Optional overrides, e.g. to test a deploy preview before go-live:
 *   OLD_ORIGIN=https://deploy-preview-1--dmdgold.netlify.app NEW_ORIGIN=https://metavoq.com node scripts/check-redirects.mjs
 * (NEW_ORIGIN changes where targets are fetched from; the Location header must still match the CSV.)
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readRedirectMap } from "./redirect-map.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const rows = readRedirectMap(path.join(root, "docs/redirect-map.csv")).filter((r) => !r.old_url.includes("*"));
const OLD_ORIGIN = process.env.OLD_ORIGIN;
const NEW_ORIGIN = process.env.NEW_ORIGIN;
const UA = { "user-agent": "metavoq-redirect-check/1.0" };

const swapOrigin = (url, origin) => (origin ? origin.replace(/\/$/, "") + new URL(url).pathname + new URL(url).search : url);
const norm = (u) => u.replace(/\/$/, "");

async function head(url) {
  // GET rather than HEAD: some handlers answer HEAD differently.
  const res = await fetch(url, { redirect: "manual", headers: UA });
  await res.body?.cancel();
  return { status: res.status, location: res.headers.get("location") };
}

const problems = [];
const targetStatus = new Map();
let checked = 0;

async function checkTarget(newUrl) {
  if (!targetStatus.has(newUrl)) {
    const fetchUrl = swapOrigin(newUrl, NEW_ORIGIN);
    targetStatus.set(newUrl, head(fetchUrl).catch((e) => ({ status: `error: ${e.message}` })));
  }
  return targetStatus.get(newUrl);
}

async function checkOne(oldUrl, expected) {
  checked++;
  const url = swapOrigin(oldUrl, OLD_ORIGIN);
  let r;
  try {
    r = await head(url);
  } catch (e) {
    problems.push(`${url}\n    request failed: ${e.message}`);
    return;
  }
  const location = r.location ? new URL(r.location, url).toString() : null;
  if (r.status !== 301 || !location || norm(location) !== norm(expected)) {
    let hint = "";
    if (location && r.status >= 300 && r.status < 400 && norm(location) !== norm(expected)) {
      const next = await head(location).catch(() => null);
      if (next && next.location && norm(new URL(next.location, location).toString()) === norm(expected)) hint = "  (chain: 2 hops)";
    }
    problems.push(`${url}\n    expected 301 → ${expected}\n    got      ${r.status}${location ? ` → ${location}` : ""}${hint}`);
    return;
  }
  const t = await checkTarget(expected);
  if (t.status !== 200) problems.push(`${url}\n    target ${expected} answered ${t.status}${t.location ? ` → ${t.location}` : ""} (expected 200)`);
}

const jobs = [];
for (const { old_url, new_url } of rows) {
  const u = new URL(old_url);
  const variants = new Set([old_url]);
  if (u.pathname !== "/") variants.add(old_url.replace(/\/?$/, "/"));
  if (!OLD_ORIGIN && u.hostname.startsWith("www.")) variants.add(old_url.replace("://www.", "://"));
  for (const v of variants) jobs.push(() => checkOne(v, new_url));
}

// Paths that must stay on dmdgold.com while Razorpay points there.
const KEEP = ["https://www.dmdgold.com/checkout?plan=retailer-edition", "https://www.dmdgold.com/checkout?plan=wholesaler-edition"];
for (const k of KEEP) {
  jobs.push(async () => {
    checked++;
    const url = swapOrigin(k, OLD_ORIGIN);
    const r = await head(url).catch((e) => ({ status: `error: ${e.message}` }));
    if (r.status !== 200) problems.push(`${url}\n    must stay on dmdgold.com and answer 200, got ${r.status}${r.location ? ` → ${r.location}` : ""}`);
  });
}

// Small concurrency pool.
const queue = [...jobs];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await queue.shift()(); }));

if (problems.length) {
  console.log(`✗ ${problems.length} of ${checked} checks failed:\n`);
  for (const p of problems) console.log(`- ${p}\n`);
  process.exit(1);
}
console.log(`✓ All ${checked} checks passed: every old URL is a single 301 to a live page, and checkout stays on dmdgold.com.`);
