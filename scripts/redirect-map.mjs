import { readFileSync } from "node:fs";

/** Reads docs/redirect-map.csv (old_url,new_url,notes). Handles quoted fields. */
export function readRedirectMap(file) {
  const lines = readFileSync(file, "utf8").split(/\r?\n/).filter(Boolean);
  const header = parseLine(lines.shift());
  return lines.map((l) => Object.fromEntries(parseLine(l).map((v, i) => [header[i], v])));
}

function parseLine(line) {
  const out = [];
  let cur = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (quoted) {
      if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; }
      else if (c === '"') quoted = false;
      else cur += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { out.push(cur); cur = ""; }
    else cur += c;
  }
  out.push(cur);
  return out;
}
