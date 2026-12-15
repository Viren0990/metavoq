"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { submitCrmLead, submitWeb3Form } from "@/lib/leads";
import { CONTACT } from "@/lib/site";

/** Demo request. Same fields and services as the dmdgold.com form (CRM lead + Web3Forms email). */
export default function DemoForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("botcheck")) return;
    const lead = {
      source: "Demo request",
      name: String(data.get("name") || ""),
      company: String(data.get("company") || ""),
      type: String(data.get("type") || ""),
      phone: String(data.get("phone") || ""),
      email: String(data.get("email") || ""),
      city: String(data.get("city") || ""),
    };
    setStatus("sending");
    void submitCrmLead(lead);
    try {
      await submitWeb3Form(lead);
      router.push("/thank-you");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="mv-form" onSubmit={onSubmit} aria-label="Book a free demo">
      <input type="checkbox" name="botcheck" className="mv-hp" tabIndex={-1} aria-hidden="true" />
      <div className="mv-field">
        <label htmlFor="demo-name">Your name</label>
        <input id="demo-name" name="name" className="mv-input" required autoComplete="name" />
      </div>
      <div className="mv-field">
        <label htmlFor="demo-company">Jewellery business name</label>
        <input id="demo-company" name="company" className="mv-input" required autoComplete="organization" />
      </div>
      <div className="mv-field">
        <label htmlFor="demo-type">Business type</label>
        <select id="demo-type" name="type" className="mv-input" required defaultValue="">
          <option value="" disabled>Choose one</option>
          <option>Retailer</option>
          <option>Wholesaler</option>
          <option>Manufacturer</option>
          <option>Other</option>
        </select>
      </div>
      <div className="mv-field">
        <label htmlFor="demo-phone">Phone number</label>
        <input id="demo-phone" name="phone" type="tel" className="mv-input" required autoComplete="tel" inputMode="tel" />
      </div>
      <div className="mv-field">
        <label htmlFor="demo-email">Email (optional)</label>
        <input id="demo-email" name="email" type="email" className="mv-input" autoComplete="email" />
      </div>
      <div className="mv-field">
        <label htmlFor="demo-city">City (optional)</label>
        <input id="demo-city" name="city" className="mv-input" autoComplete="address-level2" />
      </div>
      {status === "error" && (
        <p className="mv-form-error" role="alert">
          Something went wrong. Please call {CONTACT.phoneDisplay} or email {CONTACT.email}.
        </p>
      )}
      <div className="mv-field--full">
        <button type="submit" className="mv-btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Schedule my demo"} <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}
