import Link from "next/link";
import { PageHero } from "@/components/site/ui";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Thank You",
  description: "Your demo request has been received.",
  path: "/thank-you",
  noindex: true,
});

export default function ThankYouPage() {
  return (
    <PageHero
      eyebrow="Demo request received"
      title="Thank You!"
      lede="Your request has been received. Our team will get back to you shortly to schedule your personalized demo."
    >
      <Link href="/" className="mv-btn">Return to Home</Link>
      <Link href="/erp/guides" className="mv-btn mv-btn--ghost">Read our guides</Link>
    </PageHero>
  );
}
