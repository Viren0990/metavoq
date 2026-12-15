"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { submitWeb3Form } from "@/lib/leads";

const PRODUCTS = {
  design: { name: "Metavoq Design", thanks: "/design/thank-you" },
  ai: { name: "Metavoq AI", thanks: "/ai/thank-you" },
} as const;

/** Waitlist for a coming-soon product (Web3Forms, same service as the demo form). */
export default function WaitlistForm({ id = "mv-wait", product = "design" }: { id?: string; product?: keyof typeof PRODUCTS }) {
  const p = PRODUCTS[product];
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("botcheck")) return;
    const email = String(data.get("email") || "");
    setStatus("sending");
    try {
      await submitWeb3Form({ source: `${p.name} waitlist`, name: email, email });
      router.push(p.thanks);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
      <input type="checkbox" name="botcheck" className="mv-hp" tabIndex={-1} aria-hidden="true" />
      <label htmlFor={id} className="mv-sr">Email address</label>
      <input id={id} name="email" type="email" required autoComplete="email" placeholder="you@yourstudio.com" className="mv-input" style={{ flex: "1 1 240px", width: "auto" }} />
      <button type="submit" className="mv-btn mv-btn--ink" disabled={status === "sending"}>
        {status === "sending" ? "Joining…" : "Join the waitlist"}
      </button>
      {status === "error" && <p className="mv-form-error" role="alert" style={{ flexBasis: "100%" }}>Something went wrong. Please try again, or email info@metavoq.com.</p>}
    </form>
  );
}
