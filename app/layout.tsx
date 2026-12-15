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
  title: { default: "METAVOQ — Software for the precious metal & jewellery industry", template: "%s | METAVOQ" },
  description:
    "Metavoq is jewellery software trusted by 500+ shops: ERP for retailers and wholesalers, with jewellery CAD and an AI trained for precious metal coming soon.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "METAVOQ", url: "https://metavoq.com", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#F5F1E8" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${michroma.variable} ${interTight.variable}`}>
      <body>
        <a href="#main" className="mv-skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
