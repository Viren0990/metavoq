/**
 * Lead capture, same services as dmdgold.com: the CRM lead API and Web3Forms (email notification).
 * The Web3Forms access key is a public, client-side key (it was already in the dmdgold.com source).
 */

const WEB3FORMS_KEY = "c53a4a76-97cc-4e7b-a161-b90587220a8a";
const CRM_LEADS_URL = "https://crm-6y4s-six.vercel.app/api/leads";

export type Lead = {
  name: string;
  phone?: string;
  email?: string;
  company?: string;
  type?: string;
  city?: string;
  /** Which form sent it, e.g. "Demo request" or "Metavoq Design waitlist". */
  source: string;
};

function crmType(type?: string) {
  if (!type) return "N/A";
  const t = type.toLowerCase();
  if (t.includes("retail")) return "B2C";
  if (t.includes("wholesale")) return "B2B";
  return type.trim() || "N/A";
}

export async function submitWeb3Form(lead: Lead) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `${lead.source} — metavoq.com`,
      from_name: "metavoq.com",
      name: lead.name,
      email: lead.email || "no-email@example.com",
      message: [
        `Form: ${lead.source}`,
        `Phone: ${lead.phone || "N/A"}`,
        `Email: ${lead.email || "N/A"}`,
        `Company: ${lead.company || "N/A"}`,
        `Type: ${lead.type || "N/A"}`,
        `City: ${lead.city || "N/A"}`,
      ].join("\n"),
    }),
    keepalive: true,
  });
  if (!res.ok) throw new Error("Web3Forms submission failed");
}

export function submitCrmLead(lead: Lead) {
  // Fire-and-forget, as on dmdgold.com. The CRM needs a phone number.
  if (!lead.phone) return Promise.resolve();
  return fetch(CRM_LEADS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: lead.name,
      email: lead.email || "",
      phone: lead.phone,
      company: lead.company || "",
      status: "NEW",
      type: crmType(lead.type),
      source: "Website",
    }),
    keepalive: true,
  }).catch(() => undefined);
}
