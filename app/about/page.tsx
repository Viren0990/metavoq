import Image from "next/image";
import Link from "next/link";
import ErpSubNav from "@/components/site/ErpSubNav";
import { ContactSection, JsonLd, PageHero } from "@/components/site/ui";
import { FOUNDER, TRUST_STATS } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About METAVOQ — Built by a Jeweller, for Jewellers",
  absoluteTitle: true,
  description:
    "METAVOQ was founded in Pune by Dhanaji Macchindra Dabade after 25+ years in India's jewellery trade, to build the software he wished he had. Used by 500+ shops.",
  path: "/about",
  keywords: ["metavoq story", "metavoq", "jewellery software founder", "jewellery software pune", "indian jewellery software", "jewellery industry experience"],
});

const pains = [
  { title: "Days of Travel", desc: "Jewelers spent 3–7 days per trip travelling to wholesale hubs, often multiple times a month." },
  { title: "Cash Risk", desc: "Carrying lakhs of rupees in cash on public transport was dangerous but unavoidable." },
  { title: "Blind Buying", desc: "Without real-time data, jewelers purchased stock based on guesswork, not demand." },
  { title: "Unattended Shops", desc: "While the owner travelled, the business ran on autopilot — and suffered for it." },
];

export default function AboutPage() {
  return (
    <>
      {/* "Our story" is part of the jewellery software bar, so the bar stays in place here. */}
      <ErpSubNav />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Our Story", path: "/about" }])} />
      <PageHero
        eyebrow="Our Story"
        title={<>From the <span className="mv-gold">Shop Floor</span><br />to the Digital World</>}
        lede="A quarter-century of lived experience in India's jewelry trade — the dust of the road, the weight of gold, and the dream of something better."
      />

      {/* ONE PLATFORM */}
      <section className="mv-section mv-section--alt" style={{ borderTop: "none" }}>
        <div className="mv-wrap">
          <h2 className="mv-eyebrow" style={{ margin: 0, fontWeight: 400 }}>00 — One platform for the trade</h2>
          <p style={{ margin: "36px 0 0", maxWidth: "1180px", fontFamily: "var(--mv-display)", fontSize: "clamp(22px, 3vw, 44px)", lineHeight: "1.4", letterSpacing: "-.01em" }}>
            Built from 25 years in the jewellery trade. <span style={{ color: "#6E665A" }}>Metavoq grows from one product</span> into a platform for the whole trade.
          </p>
          <div className="mv-hairgrid mv-mt-xl">
            <div><div className="mv-num">MV / 01</div><h3 className="mv-h4" style={{ marginTop: "20px" }}><Link href="/">Metavoq jewellery software</Link></h3><p className="mv-small">Retailer and Wholesaler editions, used by 500+ jewellery shops.</p></div>
            <div><div className="mv-num">MV / 02</div><h3 className="mv-h4" style={{ marginTop: "20px" }}><Link href="/design">Metavoq Design</Link></h3><p className="mv-small">Jewellery CAD and design software. Coming soon.</p></div>
            <div><div className="mv-num">MV / 03</div><h3 className="mv-h4" style={{ marginTop: "20px" }}><Link href="/ai">Metavoq AI</Link></h3><p className="mv-small">An AI trained specifically for precious metal and jewellery. Coming soon.</p></div>
          </div>
        </div>
      </section>

      {/* WHERE IT BEGAN */}
      <section className="mv-section">
        <div className="mv-wrap mv-split">
          <div style={{ flex: "0 1 400px" }}>
            <div className="mv-portrait" style={{ width: "min(100%, 400px)" }}>
              <Image src={FOUNDER.photo} alt="Dhanaji Macchindra Dabade, founder of METAVOQ — 25 years in the Indian jewellery industry, Pune" fill sizes="(max-width: 640px) 100vw, 400px" style={{ objectFit: "cover" }} />
            </div>
          </div>
          <div className="mv-text" style={{ flex: "1 1 480px" }}>
            <div className="mv-eyebrow">Where It All Began</div>
            <h2 className="mv-h2" style={{ margin: "24px 0 28px" }}>Experienced the heart of India&apos;s jewelry trade.</h2>
            <p><strong>{FOUNDER.name}</strong> — {FOUNDER.role}</p>
            <p>Our founder didn&apos;t come from a tech company or a corporate boardroom. He came from behind the glass counter of a jewelry shop — a place where trust is earned in grams and carats, and where a single handshake can seal a deal worth lakhs.</p>
            <p>For over <strong>25 years</strong>, he worked in the Indian jewelry industry, building relationships with artisans, vendors, and customers across the country. He understood the rhythm of the trade — the festivals that drive demand, the delicate art of gold-testing, the meticulous craft of keeping stock ledgers by hand.</p>
            <p>He possesses extensive hands-on experience across the entire jewellery and bullion industry—spanning gold refining, diamond cutting, manufacturing, karigari work, global trading, gemology, and CAD design. Understanding these pain points inspired him to develop innovative software solutions tailored specifically for the industry.</p>
          </div>
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="mv-section mv-section--alt">
        <div className="mv-wrap mv-split">
          <div className="mv-text">
            <div className="mv-eyebrow">The Problem He Lived</div>
            <h2 className="mv-h2" style={{ margin: "24px 0 28px" }}>Endless travel, uncertain returns.</h2>
            <p>In the traditional jewelry trade, sourcing inventory meant packing a bag and boarding a train. Jewelers from tier-2 and tier-3 cities across India would travel for days to major wholesale hubs — Mumbai&apos;s Zaveri Bazaar, Rajkot&apos;s gold markets, Jaipur for gemstones — spending weeks away from their families and businesses.</p>
            <p>The process was exhausting and risky. Carrying cash through crowded stations. Negotiating prices without real-time market data. Returning home with stock that sometimes didn&apos;t match customer demand. And while they were away, their shops ran without them — bills went unsent, inventory went uncounted, and opportunities were lost.</p>
            <p>He saw it with his own eyes, felt it in his own bones. And he knew: <em>there had to be a better way.</em></p>
          </div>
          <div className="mv-hairgrid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))" }}>
            {pains.map((p, i) => (
              <div key={p.title}><div className="mv-num">{String(i + 1).padStart(2, "0")}</div><h3 className="mv-h4" style={{ marginTop: "18px" }}>{p.title}</h3><p className="mv-small">{p.desc}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* TURNING POINT */}
      <section className="mv-section">
        <div className="mv-wrap mv-narrow mv-center">
          <div className="mv-eyebrow">The Turning Point</div>
          <h2 className="mv-h2" style={{ marginTop: "24px" }}>&ldquo;What if the market <span className="mv-gold">came to us?</span>&rdquo;</h2>
          <div className="mv-text mv-mt-l" style={{ textAlign: "left" }}>
            <p>After years of watching fellow jewelers struggle with the same cycle — travel, buy, return, manage, repeat — our founder asked a simple but revolutionary question: What if jewelers could access trusted wholesale vendors, manage their inventory, and run their billing from a single, elegant platform — without ever leaving the shop?</p>
            <p>That question became the seed for <strong>Metavoq</strong>. He partnered with a team of passionate engineers who shared his vision and, together, they set out to build a platform that truly understood the jeweler&apos;s world — because it was built by someone who had lived it.</p>
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="mv-section mv-section--alt">
        <div className="mv-wrap mv-split">
          <div className="mv-text">
            <div className="mv-eyebrow">The Vision Today</div>
            <h2 className="mv-h2" style={{ margin: "24px 0 28px" }}>Technology that respects tradition.</h2>
            <p>METAVOQ isn&apos;t just software — it&apos;s a promise. A promise that the wisdom of generations of Indian jewelers won&apos;t be lost to outdated processes and unnecessary hardship.</p>
            <p>We believe every jeweler — whether running a single shop in a small town or managing a multi-city chain — deserves tools that are as refined and trustworthy as the gold they sell. Tools that give them their time back, their peace of mind back, and their competitive edge back.</p>
            <p>Our founder&apos;s journey from the shop floor to the tech world is the foundation of everything we build. Every feature we ship, every line of code we write, is guided by one question: <em>&ldquo;Would this make a real jeweler&apos;s life easier?&rdquo;</em></p>
          </div>
          <div className="mv-hairgrid" style={{ gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
            {TRUST_STATS.map((s) => (
              <div key={s.label}><div className="mv-stat-num mv-gold">{s.number}</div><div className="mv-stat-label">{s.label}</div></div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
