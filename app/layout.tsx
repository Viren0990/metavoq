import type { Metadata, Viewport } from "next";
import { Michroma, Inter_Tight, Libre_Baskerville } from "next/font/google";
import localFont from "next/font/local";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import "@/components/metavoq-home/metavoq-home.css";
import "./site.css";

const michroma = Michroma({ weight: "400", subsets: ["latin"], variable: "--font-michroma", display: "swap" });
const interTight = Inter_Tight({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
// Libre Baskerville: the /erp hero heading only (reads bigger and wider than Cormorant, especially on Windows).
const baskerville = Libre_Baskerville({ weight: "400", subsets: ["latin"], variable: "--font-hero", display: "swap" });
// Michroma is kept only for the METAVOQ wordmark; Cormorant Garamond is the display face for everything else.
// weight "600 700" clamps the variable font, so any heading asking for 400 or 500 still renders at 600.
// Self-hosted so size-adjust can scale it up in one place: Cormorant draws small for its font-size.
const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  weight: "600 700",
  variable: "--font-display",
  display: "swap",
  declarations: [{ prop: "size-adjust", value: "112%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://metavoq.com"),
  title: { default: "Jewellery Software & ERP for Jewellers in India | METAVOQ", template: "%s | METAVOQ" },
  description:
    "Jewellery software used by 500+ shops: GST billing, HUID stock, karigar gold tracking and B2B orders from ₹6,000/year. Jewellery CAD and AI coming soon.",
  openGraph: { type: "website", siteName: "METAVOQ", url: "https://metavoq.com", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#FDFAF3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${michroma.variable} ${interTight.variable} ${cormorant.variable} ${baskerville.variable}`}>
      <body>
        <a href="#main" className="mv-skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
