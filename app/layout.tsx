import type { Metadata, Viewport } from "next";
import { Michroma, Inter_Tight } from "next/font/google";
import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";
import "@/components/metavoq-home/metavoq-home.css";
import "./site.css";

const michroma = Michroma({ weight: "400", subsets: ["latin"], variable: "--font-michroma", display: "swap" });
const interTight = Inter_Tight({ weight: ["300", "400", "500", "600"], subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://metavoq.com"),
  title: { default: "Jewellery Software & ERP for Jewellers in India | METAVOQ", template: "%s | METAVOQ" },
  description:
    "Jewellery software used by 500+ shops: GST billing, HUID stock, karigar gold tracking and B2B orders from ₹6,000/year. Jewellery CAD and AI coming soon.",
  openGraph: { type: "website", siteName: "METAVOQ", url: "https://metavoq.com", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#F5F1E8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${michroma.variable} ${interTight.variable}`}>
      <body>
        <a href="#main" className="mv-skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
