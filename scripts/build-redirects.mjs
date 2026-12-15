#!/usr/bin/env node
/**
 * Builds migration/dmdgold/_redirects (for the dmdgold.com Netlify site) from docs/redirect-map.csv.
 *   node scripts/build-redirects.mjs
 *
 * Rules: 301 with "!" (force), one hop, specific rules first, catch-alls last.
 * There is deliberately NO site-wide "/*" catch-all: /checkout, /api/* (Razorpay webhooks,
 * contact form), /admin and the Next.js assets must keep working on dmdgold.com until
 * payments move to metavoq.com. Add "/* https://metavoq.com/erp/:splat 301!" only then.
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { readRedirectMap } from "./redirect-map.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const rows = readRedirectMap(path.join(root, "docs/redirect-map.csv"));

const specific = [];
const catchAll = [];
for (const { old_url, new_url } of rows) {
  const from = new URL(old_url.replace("*", "__splat__")).pathname.replace("__splat__", "*");
  const target = new_url;
  if (from.includes("*")) {
    catchAll.push([from, target]);
    continue;
  }
  specific.push([from, target]);
  if (from !== "/") specific.push([`${from}/`, target]); // trailing-slash variant
}

const width = Math.max(...[...specific, ...catchAll].map(([f]) => f.length)) + 2;
const line = ([from, to]) => `${from.padEnd(width)}${to}  301!`;

const out = `# dmdgold.com → metavoq.com redirects. Generated from metavoq/docs/redirect-map.csv
# by scripts/build-redirects.mjs — edit the CSV, not this file.
#
# Deploy: copy this file to the dmdgold.com project's public/ folder (public/_redirects)
# and deploy that site, only once metavoq.com/erp is live. Then run:
#   node scripts/check-redirects.mjs
#
# Not redirected on purpose (payments stay on dmdgold.com for now):
#   /checkout, /checkout/success, /test-payment, /admin/*, /api/* (incl. the Razorpay
#   webhook), /_next/*, /images/*, /models/*, /textures/*, /sitemap.xml, /robots.txt

# Pages: one rule per old URL, specific rules first
${specific.map(line).join("\n")}

# Catch-alls for unknown URLs inside the migrated sections (keep these last)
${catchAll.map(line).join("\n")}
`;

const dest = path.join(root, "migration/dmdgold/_redirects");
writeFileSync(dest, out);
console.log(`Wrote ${path.relative(root, dest)}: ${specific.length} page rules, ${catchAll.length} catch-alls`);
