import Image from "next/image";
import { BanknoteArrowDown, Store, TrainFront, TrendingDown, type LucideIcon } from "lucide-react";
import Contact from "@/components/erp-home/Contact";
import "@/components/erp-home/erp-home.css";
import ErpSubNav from "@/components/site/ErpSubNav";
import { JsonLd } from "@/components/site/ui";
import { FOUNDER, TRUST_STATS } from "@/lib/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Story — Built by a Jeweller, for Jewellers | METAVOQ",
  absoluteTitle: true,
  description:
    "METAVOQ was founded in Pune by Dhanaji Macchindra Dabade after 25+ years in India's jewellery trade, to build the software he wished he had. Used by 500+ shops.",
  path: "/about",
  keywords: ["metavoq story", "metavoq", "jewellery software founder", "jewellery software pune", "indian jewellery software", "jewellery industry experience"],
});

const pains: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: TrainFront, title: "Days of Travel", desc: "Jewelers spent 3–7 days per trip travelling to wholesale hubs, often multiple times a month." },
  { icon: BanknoteArrowDown, title: "Cash Risk", desc: "Carrying lakhs of rupees in cash on public transport was dangerous but unavoidable." },
  { icon: TrendingDown, title: "Blind Buying", desc: "Without real-time data, jewelers purchased stock based on guesswork, not demand." },
  { icon: Store, title: "Unattended Shops", desc: "While the owner travelled, the business ran on autopilot — and suffered for it." },
];

/** Our Story: the same structure as dmdgold.com/our-story, in the METAVOQ palette. */
export default function AboutPage() {
  return (
    <>
      {/* "Our story" is part of the jewellery software bar, so the bar stays in place here. */}
      <ErpSubNav />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Our Story", path: "/about" }])} />
      <div className="erp-legacy">
        {/* 1. HERO */}
        <section className="pt-20 md:pt-28 pb-24 px-6 md:px-12 text-center relative overflow-hidden bg-[#FDFAF3]">
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#D6B373]/20 rounded-full pointer-events-none" />
          <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#D6B373]/10 rounded-full pointer-events-none" />
          <div className="max-w-4xl mx-auto space-y-6 relative z-10">
            <p className="text-[#80601F] text-xs font-bold tracking-[0.3em] uppercase">Our Story</p>
            <h1 className="text-5xl md:text-7xl font-serif text-[#1C1813] leading-tight">
              From the <span className="italic text-[#80601F]">Shop Floor</span>
              <br />
              to the Digital World
            </h1>
            <p className="text-[#665E52] text-lg max-w-2xl mx-auto leading-relaxed">
              A quarter-century of lived experience in India&apos;s jewelry trade — the dust of the road, the weight of gold, and the dream of something better.
            </p>
          </div>
        </section>

        {/* 2. THE FOUNDER'S JOURNEY */}
        <section className="py-20 px-6 md:px-12 bg-[#FFFEFA]">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative min-h-[400px]">
              <div className="absolute inset-0 bg-[#F6F0E3] rounded-3xl border border-[#1C1813]/5 shadow-xl overflow-hidden">
                <Image src={FOUNDER.photo} alt="Dhanaji Macchindra Dabade, founder of METAVOQ — 25 years in the Indian jewellery industry, Pune" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <p className="text-[#80601F] text-xs font-bold tracking-[0.3em] uppercase">Where It All Began</p>
              <h2 className="text-3xl md:text-4xl font-serif text-[#1C1813] leading-tight">Experienced the heart of India&apos;s jewelry trade.</h2>
              <div className="space-y-5 text-[#665E52] text-lg leading-relaxed">
                <p className="text-[#1C1813] font-semibold">{FOUNDER.name} &mdash; {FOUNDER.role}</p>
                <p>Our founder didn&apos;t come from a tech company or a corporate boardroom. He came from behind the glass counter of a jewelry shop — a place where trust is earned in grams and carats, and where a single handshake can seal a deal worth lakhs.</p>
                <p>For over <strong className="text-[#1C1813]">25 years</strong>, he worked in the Indian jewelry industry, building relationships with artisans, vendors, and customers across the country. He understood the rhythm of the trade — the festivals that drive demand, the delicate art of gold-testing, the meticulous craft of keeping stock ledgers by hand.</p>
                <p>He possesses extensive hands-on experience across the entire jewellery and bullion industry—spanning gold refining, diamond cutting, manufacturing, karigari work, global trading, gemology, and CAD design. Understanding these pain points inspired him to develop innovative software solutions tailored specifically for the industry.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. THE PROBLEM */}
        <section className="py-24 px-6 md:px-12 bg-[#FDFAF3]">
          <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 space-y-6">
              <p className="text-[#80601F] text-xs font-bold tracking-[0.3em] uppercase">The Problem He Lived</p>
              <h2 className="text-3xl md:text-4xl font-serif text-[#1C1813] leading-tight">Endless travel, uncertain returns.</h2>
              <div className="space-y-5 text-[#665E52] text-lg leading-relaxed">
                <p>In the traditional jewelry trade, sourcing inventory meant packing a bag and boarding a train. Jewelers from tier-2 and tier-3 cities across India would travel for days to major wholesale hubs — Mumbai&apos;s Zaveri Bazaar, Rajkot&apos;s gold markets, Jaipur for gemstones — spending weeks away from their families and businesses.</p>
                <p>The process was exhausting and risky. Carrying cash through crowded stations. Negotiating prices without real-time market data. Returning home with stock that sometimes didn&apos;t match customer demand. And while they were away, their shops ran without them — bills went unsent, inventory went uncounted, and opportunities were lost.</p>
                <p>He saw it with his own eyes, felt it in his own bones. And he knew: <em className="text-[#1C1813] font-medium">there had to be a better way.</em></p>
              </div>
            </div>
            <div className="w-full md:w-1/2">
              <ul className="space-y-4">
                {pains.map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="flex gap-5 p-6 bg-[#FFFEFA] rounded-2xl border border-[#1C1813]/5 hover:-translate-y-1 transition-transform duration-300 shadow-sm">
                    <div className="w-12 h-12 bg-[#FFFEFA] rounded-xl flex items-center justify-center shrink-0 shadow-sm border border-[#1C1813]/5">
                      <Icon aria-hidden="true" size={22} strokeWidth={1.6} color="#80601F" />
                    </div>
                    <div>
                      <h3 className="text-[#1C1813] font-bold text-sm mb-1">{title}</h3>
                      <p className="text-[#665E52] text-sm leading-relaxed">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. THE TURNING POINT */}
        <section className="py-24 px-6 md:px-12 relative overflow-hidden bg-[#FFFEFA]">
          <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
            <p className="text-[#80601F] text-xs font-bold tracking-[0.3em] uppercase">The Turning Point</p>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1C1813] leading-tight">
              &ldquo;What if the market <span className="italic text-[#80601F]">came to us?</span>&rdquo;
            </h2>
            <div aria-hidden="true" className="w-16 h-1 bg-[#D6B373] mx-auto rounded-full" />
            <p className="text-[#665E52] text-lg leading-relaxed max-w-3xl mx-auto">
              After years of watching fellow jewelers struggle with the same cycle — travel, buy, return, manage, repeat — our founder asked a simple but revolutionary question: What if jewelers could access trusted wholesale vendors, manage their inventory, and run their billing from a single, elegant platform — without ever leaving the shop?
            </p>
            <p className="text-[#665E52] text-lg leading-relaxed max-w-3xl mx-auto">
              That question became the seed for <strong className="text-[#1C1813]">Metavoq</strong>. He partnered with a team of passionate engineers who shared his vision and, together, they set out to build a platform that truly understood the jeweler&apos;s world — because it was built by someone who had lived it.
            </p>
          </div>
        </section>

        {/* 5. THE VISION TODAY */}
        <section className="py-24 px-6 md:px-12 bg-[#FDFAF3] pb-40">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
              {TRUST_STATS.map((stat) => (
                <div key={stat.label} className="bg-[#FFFEFA] p-8 rounded-2xl border border-[#1C1813]/5 shadow-sm text-center hover:-translate-y-1 transition-transform duration-300">
                  <div className="text-3xl font-serif text-[#80601F] mb-2">{stat.number}</div>
                  <div className="text-xs font-bold uppercase tracking-widest text-[#665E52]">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <p className="text-[#80601F] text-xs font-bold tracking-[0.3em] uppercase">The Vision Today</p>
              <h2 className="text-3xl md:text-4xl font-serif text-[#1C1813] leading-tight">Technology that respects tradition.</h2>
              <div className="space-y-5 text-[#665E52] text-lg leading-relaxed">
                <p>Metavoq isn&apos;t just software — it&apos;s a promise. A promise that the wisdom of generations of Indian jewelers won&apos;t be lost to outdated processes and unnecessary hardship.</p>
                <p>We believe every jeweler — whether running a single shop in a small town or managing a multi-city chain — deserves tools that are as refined and trustworthy as the gold they sell. Tools that give them their time back, their peace of mind back, and their competitive edge back.</p>
                <p>Our founder&apos;s journey from the shop floor to the tech world is the foundation of everything we build. Every feature we ship, every line of code we write, is guided by one question: <em className="text-[#1C1813] font-medium">&ldquo;Would this make a real jeweler&apos;s life easier?&rdquo;</em></p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <Contact />
      </div>
    </>
  );
}
