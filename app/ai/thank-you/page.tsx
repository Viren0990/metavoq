import Link from "next/link";
import { PageHero } from "@/components/site/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "You're on the Metavoq AI waitlist",
  description: "You're on the waitlist for Metavoq AI.",
  path: "/ai/thank-you",
  noindex: true,
});

export default function AiThankYouPage() {
  return (
    <PageHero
      eyebrow="Metavoq AI · Waitlist"
      title="You’re on the list."
      lede="Thank you. We’ll email you when Metavoq AI opens for early access."
    >
      <Link href="/" className="mv-btn">Return to Home</Link>
      <Link href="/erp" className="mv-btn mv-btn--ghost">Explore Metavoq ERP</Link>
    </PageHero>
  );
}
