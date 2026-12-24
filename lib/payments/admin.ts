/** Small helpers for the admin pages. */

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });

export function when(d: Date) {
  return dateFmt.format(d);
}

export function statusClass(status: string) {
  if (status === "PAID" || status === "ACTIVATED") return "mv-status mv-status--paid";
  if (status === "PENDING") return "mv-status mv-status--pending";
  if (status === "FAILED" || status === "CANCELLED") return "mv-status mv-status--failed";
  return "mv-status mv-status--other";
}

/** PENDING purchases are checkouts that were started but never paid. */
export function statusLabel(status: string) {
  return status === "PENDING" ? "Not paid" : status.charAt(0) + status.slice(1).toLowerCase();
}
