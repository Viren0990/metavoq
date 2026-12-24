'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  ScanBarcode, 
  Users, 
  Hammer, 
  Briefcase,
  ChevronRight,
  CreditCard,
  Gem,
  Store
} from 'lucide-react';
import { motion } from 'framer-motion';

// Visual Components for each feature
const InventoryVisual = () => (
  <div className="flex items-center justify-center h-full w-full relative">
    <div className="absolute inset-0 bg-gradient-to-tr from-[#D6B373]/10 to-transparent rounded-2xl"></div>
    <div className="relative flex flex-col items-center space-y-3 p-6 bg-white/60 backdrop-blur-md rounded-xl shadow-sm border border-[#D6B373]/20 group-hover:-translate-y-2 transition-transform duration-500">
      <ScanBarcode className="w-8 h-8 text-[#80601F] mb-2" />
      <div className="flex space-x-1 w-full justify-center opacity-80">
        {[...Array(6)].map((_, i) => (
          <div key={i} className={`w-1.5 h-6 bg-gray-400 rounded-sm ${i % 2 === 0 ? 'h-8' : ''}`}></div>
        ))}
      </div>
      <div className="text-[10px] uppercase tracking-widest text-[#80601F] font-semibold mt-1">Scan Complete</div>
    </div>
  </div>
);


const CRMVisual = () => (
  <div className="flex items-center justify-center h-full w-full relative">
    <div className="relative group-hover:scale-110 transition-transform duration-500">
      <div className="w-12 h-12 rounded-full bg-[#FDFAF3] shadow-md border-2 border-[#F6F0E3] absolute -left-8 -top-4 flex items-center justify-center z-10">
        <Users className="w-5 h-5 text-[#80601F]" />
      </div>
      <div className="w-12 h-12 rounded-full bg-[#D6B373]/10 shadow-sm border-2 border-white absolute -right-8 top-4 flex items-center justify-center z-20 backdrop-blur-md">
        <div className="w-6 h-6 rounded-full bg-[#D6B373]/30"></div>
      </div>
      <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#D6B373] to-[#E3CDAA] shadow-lg flex items-center justify-center z-30 text-white relative">
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-400 rounded-full border-2 border-white"></div>
        <Users className="w-7 h-7" />
      </div>
    </div>
  </div>
);

const KarigarVisual = () => (
  <div className="flex items-center justify-center h-full w-full">
    <div className="w-full max-w-[200px] bg-[#FDFAF3] rounded-xl shadow-md p-4 group-hover:-translate-y-2 group-hover:shadow-lg transition-all duration-500">
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-8 h-8 rounded-full bg-[#D6B373]/10 flex items-center justify-center">
          <Hammer className="w-4 h-4 text-[#80601F]" />
        </div>
        <div>
          <div className="text-xs font-bold text-gray-700">Gold Bangle #120</div>
          <div className="text-[10px] text-[#6E665A]">In Production</div>
        </div>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-1.5 mb-1 relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full bg-[#D6B373] w-[65%] rounded-full group-hover:w-[85%] transition-all duration-1000 ease-out"></div>
      </div>
      <div className="flex justify-between text-[9px] text-[#6E665A] font-medium">
        <span>Ghat: 2.5%</span>
        <span className="text-[#80601F]">65% Done</span>
      </div>
    </div>
  </div>
);



// NEW: Multi-Category Product Visual — Periodic table style grid
const MultiCategoryVisual = () => {
  const metals = [
    { sym: "Au", name: "Gold", color: "bg-[#D6B373]", text: "text-white" },
    { sym: "Di", name: "Diamond", color: "bg-[#1C1813]", text: "text-white" },
    { sym: "Ag", name: "Silver", color: "bg-gray-300", text: "text-gray-800" },
    { sym: "Pt", name: "Platinum", color: "bg-gray-500", text: "text-white" },
    { sym: "Ti", name: "Titanium", color: "bg-slate-600", text: "text-white" },
    { sym: "Gm", name: "Gems", color: "bg-emerald-600", text: "text-white" },
  ];
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="grid grid-cols-3 gap-2 group-hover:scale-105 transition-transform duration-500">
        {metals.map((m, i) => (
          <div key={i} className={`w-16 h-16 ${m.color} ${m.text} rounded-xl shadow-md flex flex-col items-center justify-center group-hover:shadow-lg transition-all duration-300`}
               style={{ transitionDelay: `${i * 50}ms` }}>
            <div className="text-lg font-serif font-bold leading-none">{m.sym}</div>
            <div className="text-[7px] uppercase tracking-wider mt-0.5 opacity-80">{m.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};



// NEW: Billing Desk POS Visual
const POSVisual = () => (
  <div className="flex items-center justify-center h-full w-full">
    <div className="bg-[#FDFAF3] rounded-xl shadow-md p-4 w-full max-w-[200px] group-hover:-translate-y-2 transition-transform duration-500">
      <div className="flex justify-between items-center mb-3">
        <div className="text-[10px] text-[#80601F] font-bold uppercase tracking-wider">POS</div>
        <div className="px-1.5 py-0.5 bg-[#1C1813] text-[#80601F] text-[8px] font-bold rounded">₹6,200/g</div>
      </div>
      <div className="bg-gray-50 rounded-lg p-2 mb-2 border border-gray-100">
        <div className="text-[9px] font-bold text-gray-700">Mrs. Anjali Sharma</div>
        <div className="text-[7px] text-[#6E665A]">+91 99887 76655</div>
      </div>
      <div className="space-y-1 mb-2">
        <div className="flex justify-between text-[8px]">
          <span className="text-[#4A443B]">Gold Choker 22K</span>
          <span className="font-bold text-[#1C1813]">₹2.45L</span>
        </div>
        <div className="flex justify-between text-[7px] text-green-600">
          <span>Discount</span>
          <span>-₹5,000</span>
        </div>
      </div>
      <div className="border-t border-dashed border-gray-200 pt-2 flex justify-between items-center">
        <span className="text-[7px] text-[#6E665A] uppercase font-bold">Total</span>
        <span className="text-sm font-black text-[#1C1813]">₹2.47L</span>
      </div>
    </div>
  </div>
);

// NEW: B2B eCommerce Visual — Digital storefront
const B2BEcommerceVisual = () => (
  <div className="flex items-center justify-center h-full w-full">
    <div className="w-full max-w-[220px] group-hover:-translate-y-2 transition-transform duration-500">
      {/* Browser chrome */}
      <div className="bg-[#1C1813] rounded-t-xl px-3 py-1.5 flex items-center gap-1.5">
        <div className="w-2 h-2 rounded-full bg-red-400"></div>
        <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
        <div className="w-2 h-2 rounded-full bg-green-400"></div>
        <div className="flex-1 bg-white/10 rounded h-3.5 mx-2 flex items-center px-2">
          <span className="text-[6px] text-[#6E665A]">metavoq.com/store</span>
        </div>
      </div>
      {/* Store content */}
      <div className="bg-[#FDFAF3] rounded-b-xl border border-gray-100 shadow-lg p-3 space-y-2">
        {/* Nav */}
        <div className="flex items-center justify-between">
          <div className="text-[8px] font-bold text-[#80601F] tracking-wider">B2B STORE</div>
          <div className="flex gap-2">
            <div className="relative">
              <svg className="w-3 h-3 text-[#6E665A]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full text-[4px] text-white flex items-center justify-center font-bold">3</div>
            </div>
            <div className="relative">
              <svg className="w-3 h-3 text-[#6E665A]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#D6B373] rounded-full text-[4px] text-white flex items-center justify-center font-bold">5</div>
            </div>
          </div>
        </div>
        {/* Product mini-grid */}
        <div className="grid grid-cols-3 gap-1">
          {[1,2,3].map((i) => (
            <div key={i} className="bg-gray-50 rounded-md p-1 border border-gray-100">
              <div className="h-8 bg-gradient-to-br from-[#D6B373]/5 to-[#D6B373]/15 rounded flex items-center justify-center text-[8px]"><svg aria-hidden="true" viewBox="0 0 24 24" className="w-3 h-3" fill="none" stroke="#80601F" strokeWidth="1.5"><path d="M6 3h12l3 6-9 12L3 9z M3 9h18 M9 3l3 18 3-18" /></svg></div>
              <div className="text-[5px] font-bold text-gray-700 mt-0.5 truncate">Design #{1040+i}</div>
              <div className="text-[5px] text-[#80601F] font-bold">22K • In Stock</div>
            </div>
          ))}
        </div>
        {/* Checkout bar */}
        <div className="bg-[#D6B373] rounded-md px-2 py-1 flex justify-between items-center">
          <span className="text-[6px] text-white font-bold">Cart: 5 items</span>
          <span className="text-[7px] text-white font-black">Checkout →</span>
        </div>
      </div>
    </div>
  </div>
);

// Reusable Card Component
const BentoCard = ({
  title,
  subtitle,
  description,
  visual,
  icon: Icon,
  href,
  className = "",
  delay = 0
}: {
  href: string;
  title: string;
  subtitle: string;
  description: string;
  visual: React.ReactNode;
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: delay * 0.1, ease: "easeOut" }}
    className={`
      group relative overflow-hidden rounded-3xl p-6 md:p-8 flex flex-col md:flex-row
      w-[84%] shrink-0 snap-center md:w-auto
      bg-[#F6F0E3] border border-[#D6B373]/20 
      hover:shadow-2xl hover:shadow-[#D6B373]/15 hover:-translate-y-1 
      transition-all duration-500 ease-out h-full
      ${className}
    `}
  >
    {/* Hover Gradient Background */}
    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#D6B373]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

    <div className="relative z-10 flex flex-col md:w-3/5 justify-between md:pr-4 h-full items-start text-left">
      <div>
        <div className="flex items-center space-x-2 mb-3 justify-start">
          <div className="p-2 bg-[#FDFAF3] rounded-lg shadow-sm border border-[#D6B373]/10">
            <Icon className="w-5 h-5 text-[#80601F]" />
          </div>
          <p className="text-[#80601F] text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase">
            {subtitle}
          </p>
        </div>
        <h3 className="text-xl md:text-2xl font-serif text-[#1C1813] mb-3 group-hover:text-[#80601F] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-[#665E52] text-sm leading-relaxed mb-6 line-clamp-3">
          {description}
        </p>
      </div>
      
      <Link href={href} className="mt-auto flex w-fit items-center text-xs font-semibold tracking-widest text-[#1C1813] uppercase opacity-100 md:opacity-0 md:-translate-x-4 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:translate-x-0 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500 ease-out relative z-20">
        <span className="mr-2 border-b border-[#D6B373]">Explore {subtitle}<span className="sr-only">: {title}</span></span>
        <ChevronRight className="w-4 h-4 text-[#80601F]" />
      </Link>
    </div>
    
    <div className="w-full md:w-2/5 mt-6 md:mt-0 relative z-0 min-h-[140px] md:min-h-[160px] flex items-center justify-center">
       {/* Background glow behind visual */}
       <div className="absolute inset-0 bg-gradient-to-t from-[#D6B373]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-95 group-hover:scale-100"></div>
       {visual}
    </div>
  </motion.div>
);

/** On phones, step the feature row along by itself; a touch pauses it for a while. */
function useAutoAdvance(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const phone = window.matchMedia('(max-width: 767px)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let pausedUntil = 0;
    let visible = false;
    const pause = () => { pausedUntil = Date.now() + 8000; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(row);
    row.addEventListener('pointerdown', pause, { passive: true });
    row.addEventListener('touchstart', pause, { passive: true });
    row.addEventListener('wheel', pause, { passive: true });
    const timer = window.setInterval(() => {
      if (!phone.matches || still.matches || !visible || Date.now() < pausedUntil) return;
      // Centre the next card (the row snaps to card centres); after the last, go back to the first.
      const cards = Array.from(row.children) as HTMLElement[];
      const centre = row.scrollLeft + row.clientWidth / 2;
      const next = cards.find((c) => c.offsetLeft + c.offsetWidth / 2 > centre + 10);
      const left = next ? next.offsetLeft - (row.clientWidth - next.offsetWidth) / 2 : 0;
      row.scrollTo({ left, behavior: 'smooth' });
    }, 3200);
    return () => {
      window.clearInterval(timer);
      io.disconnect();
      row.removeEventListener('pointerdown', pause);
      row.removeEventListener('touchstart', pause);
      row.removeEventListener('wheel', pause);
    };
  }, [ref]);
}

export default function Features() {
  const rowRef = useRef<HTMLDivElement>(null);
  useAutoAdvance(rowRef);
  const featuresData = [
    {
      subtitle: "B2B eCommerce",
      href: "/erp/wholesale-app",
      title: "Your Digital Wholesale Store",
      description: "Give your retailers a premium B2B shopping experience. Digital catalogue with advanced filters, wishlist, cart & multi-step checkout, order tracking, ratings & reviews, and GST-compliant invoice downloads — all from their browser.",
      icon: Store,
      visual: <B2BEcommerceVisual />,
      className: "md:col-span-2",
    },
    {
      subtitle: "Billing & POS",
      href: "/erp/gst-billing",
      title: "Digital Counter",
      description: "Phone lookup, SKU scan, auto GST calculation, and quotation-to-invoice conversion. Your counter, now digital.",
      icon: CreditCard,
      visual: <POSVisual />,
      className: "md:col-span-1",
    },
    {
      subtitle: "Inventory",
      href: "/erp/huid-tracking",
      title: "QR & Barcode Precision",
      description: "QR and barcode generation for instant product identification, billing, and stock audits.",
      icon: ScanBarcode,
      visual: <InventoryVisual />,
      className: "md:col-span-1",
    },
    {
      subtitle: "Multi-Category",
      href: "/erp/features#capabilities",
      title: "Every Metal, One Platform",
      description: "Gold, Diamond, Silver, Platinum, Titanium, Gems & Bullion — manage all product categories with full specifications, purity tracking, and 4C diamond support in a single unified catalogue.",
      icon: Gem,
      visual: <MultiCategoryVisual />,
      className: "md:col-span-2",
    },
    {
      subtitle: "Manufacturing",
      href: "/erp/custom-orders",
      title: "Custom Orders & Karigars",
      description: "Take custom orders, assign each item to a karigar with a return date, and print job cards and customer receipts. Plus full artisan profiles and inward & outward challans — every piece tracked from order to counter.",
      icon: Hammer,
      visual: <KarigarVisual />,
      className: "md:col-span-2",
    },
    {
      subtitle: "CRM Suite",
      href: "/erp/crm",
      title: "Client Relationships",
      description: "Track purchase history and automatically send personalized birthday offers to build lasting loyalty.",
      icon: Users,
      visual: <CRMVisual />,
      className: "md:col-span-1",
    },
  ];

  return (
    <div className="relative z-20 bg-[#FDFAF3] w-full py-24 px-6 md:px-12 shadow-[0_-50px_100px_rgba(0,0,0,0.05)] rounded-t-[3rem] overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#D6B373 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* SECTION HEADER */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-[#1C1813]">
            Everything Your Jewellery Business Needs
          </h2>
          <p className="text-[#665E52] max-w-2xl mx-auto text-lg leading-relaxed">
            From tracking every gram of gold to generating instant E-invoices. Multi-category product management, GST-compliant billing, karigar tracking, and B2B wholesale — all in one platform.
          </p>
        </motion.div>

        {/* TWO EDITIONS CALLOUT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-10 w-full md:bg-gradient-to-br md:from-[#F6F0E3] md:to-white md:rounded-[2rem] md:border md:border-[#D6B373]/20 md:p-12 md:shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D6B373]/5 rounded-full blur-[80px]"></div>
          
          <div className="flex flex-col lg:flex-row gap-10 items-center">
            {/* Left side text */}
            <div className="flex-1 text-left">
              <h3 className="text-3xl md:text-4xl font-serif text-[#1C1813] mb-4">
                Built for Retailers &amp; Wholesalers
              </h3>
              <p className="text-[#665E52] leading-relaxed mb-6">
                Whether you run a fast-paced retail showroom or manage a high-volume B2B manufacturing business, we have a specialized edition designed exactly for your workflow.<span className="hidden md:inline"> Explore the glimpse of shared features below, or dive into the complete plans.</span>
              </p>
              <Link href="/erp/pricing" className="inline-flex items-center gap-2 border border-[#D6B373] text-[#80601F] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#D6B373] hover:text-white transition-all duration-300">
                Compare Both Editions
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            
            {/* Right side cards */}
            <div className="flex-1 w-full grid grid-cols-2 gap-3 sm:gap-4">
              {/* Retailer Card */}
              <Link href="/erp/features#retailers" className="group bg-[#FDFAF3] rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm hover:border-[#D6B373]/40 hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <div className="hidden sm:flex w-10 h-10 rounded-xl bg-[#D6B373]/10 items-center justify-center">
                    <Store className="w-5 h-5 text-[#80601F]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1C1813]">Retailer Edition</div>
                    <div className="text-[10px] text-[#6E665A] font-medium uppercase tracking-wider">For Showrooms</div>
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-[#665E52] sm:mb-4">
                  <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-[#D6B373]"></div> CRM & Customer Tracking</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-[#D6B373]"></div> URD Purchases & Exchanges</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-[#D6B373]"></div> Smart Billing & POS</li>
                </ul>
                <div className="text-[10px] font-bold text-[#80601F] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center">
                  View Edition <ChevronRight className="w-3 h-3 ml-1" />
                </div>
              </Link>

              {/* Wholesaler Card */}
              <Link href="/erp/features#wholesalers" className="group bg-[#FDFAF3] rounded-2xl border border-gray-200 p-4 sm:p-6 shadow-sm hover:border-[#D6B373]/40 hover:shadow-md transition-all">
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <div className="hidden sm:flex w-10 h-10 rounded-xl bg-[#D6B373]/10 items-center justify-center">
                    <Briefcase className="w-5 h-5 text-[#80601F]" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#1C1813]">Wholesaler Edition</div>
                    <div className="text-[10px] text-[#6E665A] font-medium uppercase tracking-wider">For B2B Mfg.</div>
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-[#665E52] sm:mb-4">
                  <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-[#D6B373]"></div> B2B Digital Storefront</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-[#D6B373]"></div> Bulk Management</li>
                  <li className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-[#D6B373]"></div> Role-Based Access</li>
                </ul>
                <div className="text-[10px] font-bold text-[#80601F] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center">
                  View Edition <ChevronRight className="w-3 h-3 ml-1" />
                </div>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* SHARED FEATURES DIVIDER */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="h-[1px] flex-1 bg-gray-200"></div>
          <span className="text-[10px] sm:text-xs font-bold text-[#6E665A] uppercase tracking-widest text-center">
            A Glimpse of Shared Features
          </span>
          <div className="h-[1px] flex-1 bg-gray-200"></div>
        </motion.div>

        {/* BENTO GRID LAYOUT */}
        {/* Phones: one row to swipe through. Larger screens: the bento grid. */}
        <div ref={rowRef} className="flex md:grid md:grid-cols-3 gap-4 md:gap-6 md:auto-rows-[minmax(280px,auto)] overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-6 px-6 md:mx-0 md:px-0 pb-2 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {featuresData.map((feature, i) => (
            <BentoCard
              key={i}
              title={feature.title}
              subtitle={feature.subtitle}
              description={feature.description}
              icon={feature.icon}
              href={feature.href}
              visual={feature.visual}
              className={feature.className}
              delay={i}
            />
          ))}
          {/* Phones: the row ends in an arrow-shaped card to the full features page */}
          <Link
            href="/erp/features"
            className="md:hidden w-[62%] shrink-0 snap-center self-center flex flex-col justify-center gap-3 bg-[#1C1813] text-[#FFFDF8] pl-6 pr-14 py-12 rounded-l-2xl"
            style={{ clipPath: 'polygon(0 0, 78% 0, 100% 50%, 78% 100%, 0 100%)' }}
          >
            <span className="text-2xl font-serif leading-tight">See all features</span>
            <span className="text-sm text-[#E6C273]">Tap to open the features page</span>
            <ChevronRight className="w-7 h-7 text-[#E6C273]" />
          </Link>
        </div>
        <p className="md:hidden text-[#6E665A] text-xs mt-3">Swipe or wait for more →</p>

        {/* EXPLORE ALL FEATURES CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <Link 
            href="/erp/features" 
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#1C1813] text-white text-sm font-bold tracking-widest uppercase rounded-full hover:bg-[#D6B373] transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Explore All Features
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <p className="text-[#6E665A] text-xs mt-3 tracking-wide">E-Invoicing, Bulk Management, CRM, B2B Store & much more</p>
        </motion.div>

        
        
      </div>
    </div>
  );
}