'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Store, Briefcase, ChevronDown } from 'lucide-react';
import { InventoryVisual, BillingDeskVisual, B2BEcommerceStoreVisual, KarigarVisual } from './ErpVisuals';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Edition = 'retailers' | 'wholesalers';

/** Phones only: renders a 560×600 desktop visual scaled down to the column width. */
function ScaledVisual({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.58);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(Math.min(1, entry.contentRect.width / 560)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="md:hidden mt-6 w-full" style={{ height: 600 * scale }}>
      <div className="w-[560px] h-[600px] origin-top-left" style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}


// --- MOCK UI COMPONENTS (Visuals for the Right Side) ---

const LoginVisual = () => (
  <div className="w-full h-full bg-slate-50 rounded-3xl border border-gray-200 p-6 flex items-center justify-center shadow-2xl relative overflow-hidden">
    <div className="w-full max-w-sm bg-[#FDFAF3] p-6 rounded-2xl shadow-lg border border-gray-100 relative z-10">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <span className="text-[#80601F] font-bold border-b-2 border-[#D6B373] pb-4 -mb-4 px-2">Admin / Seller</span>
        <span className="text-[#6E665A] font-medium px-2 cursor-pointer hover:text-[#4A443B]">B2B Buyer</span>
      </div>
      <div className="space-y-5">
        <div>
          <label className="text-[10px] text-[#665E52] uppercase tracking-wider font-bold">Store Code / GSTIN</label>
          <div className="h-10 w-full bg-gray-50 rounded-lg border border-gray-200 mt-1 flex items-center px-3 text-gray-700 text-sm font-medium">MVQ-JEWELS-01</div>
        </div>
        <div>
          <label className="text-[10px] text-[#665E52] uppercase tracking-wider font-bold">Registered Mobile / Staff ID</label>
          <div className="h-10 w-full bg-gray-50 rounded-lg border border-gray-200 mt-1 flex items-center px-3 text-gray-700 text-sm flex justify-between">
            <span className="font-medium">+91 98765 43210</span>
            <span className="text-[#80601F] text-xs font-bold cursor-pointer">Get OTP</span>
          </div>
        </div>
        <div>
          <label className="text-[10px] text-[#665E52] uppercase tracking-wider font-bold">Security PIN / OTP</label>
          <div className="flex gap-2 mt-1">
            {[...Array(6)].map((_, i) => (
              <div key={i} className={`h-10 flex-1 rounded-lg border flex items-center justify-center text-lg font-bold ${i < 4 ? 'border-[#D6B373] text-[#1C1813] bg-[#FDFAF3]' : 'border-gray-200 bg-gray-50 text-transparent'}`}>
                {i < 4 ? '•' : ''}
              </div>
            ))}
          </div>
        </div>
        <div className="h-11 w-full bg-[#1C1813] rounded-lg mt-6 flex items-center justify-center text-white font-bold text-sm shadow-md cursor-pointer hover:bg-black transition-colors">
          Secure Login
        </div>
        <div className="text-center text-[10px] text-[#6E665A] mt-2 flex items-center justify-center gap-1">
          <span>🔒</span> End-to-end encrypted connection
        </div>
      </div>
    </div>
    {/* Background decorative elements */}
    <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#D6B373]/10 rounded-full blur-3xl"></div>
    <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-[#1C1813]/5 rounded-full blur-3xl"></div>
  </div>
);

const URDVisual = () => (
  <div className="w-full h-full bg-[#FDFAF3] rounded-3xl border border-gray-200 p-8 shadow-2xl flex flex-col">
    <div className="text-center mb-6">
      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2 text-orange-700 font-bold">URD</div>
      <div className="font-bold text-[#1C1813]">Old Gold Purchase</div>
    </div>
    <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-4">
      <div className="flex justify-between border-b pb-2">
        <span className="text-sm text-[#665E52]">Item Received</span>
        <span className="font-medium text-[#1C1813]">Old Bangles</span>
      </div>
      <div className="flex justify-between border-b pb-2">
        <span className="text-sm text-[#665E52]">Gross Wt. / Purity</span>
        <span className="font-medium text-[#1C1813]">20.00g / 75%</span>
      </div>
      <div className="flex justify-between">
        <span className="text-sm text-[#665E52]">Fine Gold Yield</span>
        <span className="font-bold text-[#80601F]">15.00g</span>
      </div>
    </div>
    <div className="mt-auto border-t pt-4 text-center">
      <div className="text-xs text-[#6E665A] mb-1 uppercase tracking-widest font-bold">Exchange Value Adjusted</div>
      <div className="text-3xl font-black text-[#1C1813]">₹93,000</div>
    </div>
  </div>
);

const TrackingVisual = () => (
  <div className="w-full h-full bg-[#1C1813] rounded-3xl border border-white/10 p-8 shadow-2xl relative overflow-hidden">
     <div className="text-[#D6B373] text-xs font-bold tracking-widest uppercase mb-8">Order Lifecycle</div>
     
     <div className="space-y-8 relative z-10">
        <div className="flex gap-4 items-center">
           <div className="w-8 h-8 rounded-full bg-green-500 text-white font-bold flex items-center justify-center shadow-lg shadow-green-500/20">✓</div>
           <div className="text-gray-300 font-medium">Order Confirmed & Advance</div>
        </div>
        <div className="flex gap-4 items-center">
           <div className="w-8 h-8 rounded-full bg-[#D6B373] text-[#1C1813] font-bold flex items-center justify-center animate-pulse shadow-lg shadow-[#D6B373]/30">2</div>
           <div className="text-white font-bold">In Production / Processing</div>
        </div>
        <div className="flex gap-4 items-center opacity-30">
           <div className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center">3</div>
           <div className="text-gray-500">Quality Inspection</div>
        </div>
        <div className="flex gap-4 items-center opacity-30">
           <div className="w-8 h-8 rounded-full border border-gray-500 flex items-center justify-center">4</div>
           <div className="text-gray-500">Ready for Delivery</div>
        </div>
     </div>

     <div className="absolute left-[2.2rem] top-20 w-0.5 h-48 bg-gray-800 -z-0">
        <div className="w-full h-[40%] bg-[#D6B373]"></div>
     </div>
  </div>
);

const EInvoiceVisual = () => (
  <div className="w-full h-full bg-slate-50 rounded-3xl border border-gray-200 p-8 shadow-2xl flex flex-col">
    <div className="flex justify-between items-start mb-6">
      <div>
        <div className="text-xl font-serif font-bold text-[#1C1813]">TAX INVOICE</div>
        <div className="text-xs text-[#665E52] mt-1 font-mono">GSTIN: 27AADCB2230M1Z2</div>
      </div>
      <div className="w-16 h-16 bg-[#FDFAF3] p-1 border rounded-lg shadow-sm">
        <div className="w-full h-full bg-gray-800 grid grid-cols-3 gap-0.5 p-0.5">
          {[...Array(9)].map((_, i) => <div key={i} className={i % 2 === 0 ? 'bg-[#FDFAF3]' : 'bg-transparent'} />)}
        </div>
      </div>
    </div>
    <div className="space-y-3 bg-[#FDFAF3] p-5 rounded-xl border shadow-sm flex-1">
       <div className="flex justify-between text-sm">
         <span className="text-[#4A443B] font-medium">Taxable Value</span>
         <span className="font-bold text-[#1C1813]">₹1,00,000</span>
       </div>
       <div className="flex justify-between text-sm border-t border-dashed pt-2">
         <span className="text-[#665E52]">CGST (1.5%)</span>
         <span className="font-medium">₹1,500</span>
       </div>
       <div className="flex justify-between text-sm">
         <span className="text-[#665E52]">SGST (1.5%)</span>
         <span className="font-medium">₹1,500</span>
       </div>
       <div className="flex justify-between text-sm border-t pt-2 mt-2">
         <span className="text-gray-800 font-bold uppercase text-[10px] tracking-wider">Invoice Total</span>
         <span className="font-black text-[#1C1813]">₹1,03,000</span>
       </div>
    </div>
    <div className="mt-6">
      <div className="w-full bg-green-100 text-green-700 h-10 rounded-lg flex items-center justify-center text-xs font-bold tracking-wider uppercase border border-green-200">
        ✓ Govt Portal Synced
      </div>
    </div>
  </div>
);

const ExcelVisual = () => (
  <div className="w-full h-full bg-[#f0f9f4] rounded-3xl border border-green-200 p-8 shadow-2xl flex flex-col">
    <div className="flex items-center gap-3 mb-6">
      <div className="w-10 h-10 bg-green-700 text-white rounded-lg flex items-center justify-center font-bold text-xl shadow-md">X</div>
      <div className="text-green-800 font-bold text-lg">Excel Ready</div>
    </div>
    <div className="bg-[#FDFAF3] border border-green-100 rounded-xl overflow-hidden flex-1 shadow-sm">
      <div className="flex bg-gray-50 border-b border-gray-200 text-[10px] uppercase tracking-wider font-bold text-[#665E52] p-3">
        <div className="flex-1">Date</div>
        <div className="flex-1">Inv No.</div>
        <div className="flex-1 text-right">Amount</div>
      </div>
      {[...Array(5)].map((_, i) => {
        const staticAmounts = ['37,494', '28,192', '45,291', '15,302', '53,920'];
        return (
          <div key={i} className="flex border-b border-gray-50 text-xs text-[#4A443B] p-3 hover:bg-gray-50 transition-colors">
            <div className="flex-1 font-medium">12 Oct</div>
            <div className="flex-1 font-mono text-[#6E665A]">INV-00{i+1}</div>
            <div className="flex-1 text-right font-bold text-[#1C1813]">₹{staticAmounts[i]}</div>
          </div>
        );
      })}
    </div>
    <div className="mt-6 bg-green-700 text-white h-12 rounded-xl flex items-center justify-center font-bold cursor-pointer hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20">
      Export Data (.xlsx)
    </div>
  </div>
);

// --- NEW VISUAL COMPONENTS ---

const MultiCategoryHubVisual = () => {
  const categories = [
    { sym: "Au", name: "Gold", bg: "#D6B373" },
    { sym: "Di", name: "Diamond", bg: "#1C1813" },
    { sym: "Ag", name: "Silver", bg: "#9CA3AF" },
    { sym: "Pt", name: "Platinum", bg: "#6B7280" },
    { sym: "Ti", name: "Titanium", bg: "#475569" },
    { sym: "Gm", name: "Gems", bg: "#059669" },
    { sym: "Sp", name: "Semi Prec.", bg: "#7C3AED" },
    { sym: "Bu", name: "Bullion", bg: "#B45309" },
  ];
  return (
    <div className="w-full h-full bg-[#F6F0E3] rounded-3xl border border-[#D6B373]/20 p-8 flex flex-col shadow-2xl relative overflow-hidden">
      <div className="flex justify-between items-center mb-6">
        <div className="text-[#80601F] text-xs font-bold tracking-widest uppercase">Product Hub</div>
        <div className="px-3 py-1 bg-[#D6B373] text-[#1C1813] text-[10px] tracking-wider font-bold rounded-full shadow-sm uppercase">7+ Categories</div>
      </div>
      <div className="text-xl font-serif text-[#1C1813] mb-4">Jewellery → Necklace → Choker</div>
      <div className="text-[10px] text-[#665E52] mb-4 bg-[#FDFAF3] px-3 py-2 rounded-lg border border-gray-100 shadow-sm font-mono">
        SKU: <span className="text-[#80601F] font-bold">MVQ-NK-CH-001</span> | HUID: <span className="font-bold">AB34XY</span> | 22K (916)
      </div>
      <div className="grid grid-cols-4 gap-2 flex-1">
        {categories.map((cat, i) => (
          <div key={i} className="rounded-xl flex flex-col items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer p-2 border border-white/50"
               style={{ backgroundColor: cat.bg + '20' }}>
            <div className="text-xl font-serif font-bold" style={{ color: cat.bg }}>{cat.sym}</div>
            <div className="text-[8px] font-bold uppercase tracking-wider text-center mt-0.5" style={{ color: cat.bg }}>{cat.name}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-4 gap-2 text-[8px] font-bold uppercase tracking-wider text-center">
        <div className="bg-[#FDFAF3] rounded-lg p-2 border border-gray-100 shadow-sm">
          <div className="text-[#6E665A]">Carat</div>
          <div className="text-[#1C1813] text-sm mt-0.5">22K</div>
        </div>
        <div className="bg-[#FDFAF3] rounded-lg p-2 border border-gray-100 shadow-sm">
          <div className="text-[#6E665A]">Weight</div>
          <div className="text-[#1C1813] text-sm mt-0.5">45.5g</div>
        </div>
        <div className="bg-[#FDFAF3] rounded-lg p-2 border border-gray-100 shadow-sm">
          <div className="text-[#6E665A]">Purity</div>
          <div className="text-[#1C1813] text-sm mt-0.5">916</div>
        </div>
        <div className="bg-[#FDFAF3] rounded-lg p-2 border border-gray-100 shadow-sm">
          <div className="text-[#6E665A]">Gender</div>
          <div className="text-[#1C1813] text-sm mt-0.5">Unisex</div>
        </div>
      </div>
    </div>
  );
};

const PartyManagementVisual = () => (
  <div className="w-full h-full bg-[#FDFAF3] rounded-3xl border border-gray-200 p-8 shadow-2xl flex flex-col">
    <div className="text-[#80601F] text-xs font-bold tracking-widest uppercase mb-6">Party Network</div>
    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-3">
      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="text-[10px] text-blue-600 font-bold uppercase tracking-wider">Buyer Party</div>
          <div className="text-sm font-bold text-[#1C1813] mt-1">Sharma Jewellers</div>
          <div className="text-[10px] text-[#665E52] mt-0.5">GSTIN: 27AADCS1234M1Z5</div>
        </div>
        <div className="px-2 py-1 bg-green-100 text-green-700 text-[9px] font-bold rounded-full border border-green-200">✓ Approved</div>
      </div>
      <div className="flex gap-2 mt-2">
        <div className="text-[8px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-bold">KYC Verified</div>
        <div className="text-[8px] bg-gray-100 text-[#4A443B] px-2 py-0.5 rounded-full font-bold">12 Orders</div>
      </div>
    </div>
    <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-4">
      <div className="flex justify-between items-start mb-2">
        <div>
          <div className="text-[10px] text-orange-700 font-bold uppercase tracking-wider">Seller Party</div>
          <div className="text-sm font-bold text-[#1C1813] mt-1">Zaveri Manufacturers</div>
          <div className="text-[10px] text-[#665E52] mt-0.5">PAN: ABCDE1234F</div>
        </div>
        <div className="px-2 py-1 bg-yellow-100 text-yellow-700 text-[9px] font-bold rounded-full border border-yellow-200">⏳ In Review</div>
      </div>
      <div className="flex gap-2 mt-2">
        <div className="text-[8px] bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-bold">Docs Uploaded</div>
        <div className="text-[8px] bg-gray-100 text-[#4A443B] px-2 py-0.5 rounded-full font-bold">Pending</div>
      </div>
    </div>
    <div className="mt-auto bg-gray-50 rounded-xl p-4 border border-gray-100">
      <div className="text-[9px] text-[#6E665A] uppercase font-bold tracking-wider mb-3">Approval Workflow</div>
      <div className="flex items-center gap-1.5 justify-between">
        {['Draft', 'Submitted', 'In Review', 'Approved'].map((step, i) => (
          <React.Fragment key={i}>
            <div className={`text-[8px] font-bold px-2 py-1 rounded-full ${i < 2 ? 'bg-green-100 text-green-700' : i === 2 ? 'bg-[#D6B373]/20 text-[#80601F]' : 'bg-gray-200 text-[#6E665A]'}`}>
              {step}
            </div>
            {i < 3 && <div className="w-3 h-0.5 bg-gray-200 flex-shrink-0"></div>}
          </React.Fragment>
        ))}
      </div>
    </div>
  </div>
);

const QuotationVisual = () => (
  <div className="w-full h-full bg-[#F6F0E3] rounded-3xl border border-[#D6B373]/20 p-8 shadow-2xl flex flex-col relative overflow-hidden">
    <div className="flex justify-between items-center mb-6">
      <div>
        <div className="text-[#80601F] text-xs font-bold tracking-widest uppercase">Quotation Desk</div>
        <div className="text-lg font-serif text-[#1C1813] mt-1">Quick Estimate</div>
      </div>
      <div className="w-10 h-10 rounded-full bg-[#FDFAF3] flex items-center justify-center shadow border border-gray-100">
        <span className="text-lg">📋</span>
      </div>
    </div>
    <div className="bg-[#FDFAF3] rounded-xl shadow-sm border border-gray-100 p-5 flex-1">
      <div className="flex justify-between border-b border-gray-100 pb-3 mb-3">
        <div>
          <div className="text-[10px] text-[#6E665A] uppercase font-bold tracking-wider">Customer</div>
          <div className="text-sm font-bold text-[#1C1813] mt-0.5">Mr. Rajesh Patel</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-[#6E665A] uppercase font-bold tracking-wider">Quote #</div>
          <div className="text-sm font-mono text-[#80601F] font-bold mt-0.5">QT-2024-089</div>
        </div>
      </div>
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-[#4A443B]">22K Gold Necklace (45g)</span>
          <span className="font-bold text-[#1C1813]">₹2,79,000</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-[#4A443B]">Diamond Studs (1.2ct)</span>
          <span className="font-bold text-[#1C1813]">₹85,000</span>
        </div>
        <div className="flex justify-between text-xs text-[#6E665A] border-t border-dashed pt-2">
          <span>Making Charges</span>
          <span>₹12,500</span>
        </div>
      </div>
      <div className="flex justify-between items-center bg-[#F6F0E3] p-3 rounded-lg border border-[#D6B373]/20">
        <span className="text-xs font-bold text-[#6E665A] uppercase tracking-wider">Estimated Total</span>
        <span className="text-xl font-black text-[#1C1813]">₹3,76,500</span>
      </div>
    </div>
    <div className="mt-4 grid grid-cols-2 gap-3">
      <div className="h-10 bg-[#FDFAF3] border border-gray-200 rounded-lg flex items-center justify-center text-xs font-bold text-[#4A443B] cursor-pointer hover:bg-gray-50 transition-colors shadow-sm">
        📄 Download PDF
      </div>
      <div className="h-10 bg-[#D6B373] rounded-lg flex items-center justify-center text-xs font-bold text-[#1C1813] cursor-pointer hover:bg-[#b0956b] transition-colors shadow-lg shadow-[#D6B373]/20">
        → Convert to Invoice
      </div>
    </div>
  </div>
);

// --- PRODUCT DASHBOARD VISUAL ---
const ProductDashboardVisual = () => (
  <div className="w-full h-full bg-[#FDFAF3] rounded-3xl border border-gray-200 p-6 shadow-2xl flex flex-col">
    <div className="flex justify-between items-center mb-4">
      <div>
        <div className="text-[#80601F] text-[10px] font-bold tracking-widest uppercase">Product Dashboard</div>
        <div className="text-lg font-serif text-[#1C1813]">Stock Overview</div>
      </div>
      <div className="flex gap-2">
        <div className="px-2 py-1 bg-gray-100 rounded-md text-[8px] font-bold text-[#4A443B]">Grid View</div>
        <div className="px-2 py-1 bg-[#D6B373]/10 rounded-md text-[8px] font-bold text-[#80601F]">All Products</div>
      </div>
    </div>
    {/* Mini product grid */}
    <div className="space-y-2 flex-1">
      {[
        { name: 'Gold Choker Set', sku: 'MVQ-NK-CH-001', status: 'Visible', huid: 'AB34XY', price: '₹2.8L' },
        { name: 'Diamond Ring 1.5ct', sku: 'MVQ-RG-DI-042', status: 'Hidden', huid: 'CD56WZ', price: '₹1.2L' },
        { name: 'Silver Anklet Pair', sku: 'MVQ-AK-AG-019', status: 'Visible', huid: 'EF78UV', price: '₹4,500' },
        { name: 'Platinum Band', sku: 'MVQ-BD-PT-007', status: 'Disabled', huid: 'GH90ST', price: '₹45,000' },
      ].map((item, i) => (
        <div key={i} className="flex items-center gap-3 bg-gray-50 rounded-lg p-2.5 border border-gray-100">
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-[#D6B373]/10 to-[#D6B373]/20 flex items-center justify-center text-sm flex-shrink-0">💍</div>
          <div className="flex-1 min-w-0">
            <div className="text-[10px] font-bold text-[#1C1813] truncate">{item.name}</div>
            <div className="text-[8px] text-[#6E665A] font-mono">{item.sku} · HUID: {item.huid}</div>
          </div>
          <div className="text-[9px] font-bold text-[#1C1813] flex-shrink-0">{item.price}</div>
          <div className={`px-1.5 py-0.5 rounded text-[7px] font-bold flex-shrink-0 ${item.status === 'Visible' ? 'bg-green-100 text-green-700' : item.status === 'Hidden' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-600'}`}>{item.status}</div>
        </div>
      ))}
    </div>
    {/* Bottom actions */}
    <div className="mt-3 flex justify-between items-center pt-3 border-t border-gray-100">
      <div className="flex gap-2">
        <div className="px-2 py-1 bg-[#1C1813] text-white rounded text-[8px] font-bold">Edit Selected</div>
        <div className="px-2 py-1 bg-gray-100 text-[#4A443B] rounded text-[8px] font-bold">Print Barcode</div>
      </div>
      <div className="text-[9px] text-[#6E665A]">Showing 4 of 342 products</div>
    </div>
  </div>
);

// --- KARIGAR MANAGEMENT VISUAL ---
// --- BULK UPLOAD VISUAL ---
const BulkUploadVisual = () => (
  <div className="w-full h-full bg-[#FDFAF3] rounded-3xl border border-gray-200 p-6 shadow-2xl flex flex-col">
    <div className="flex justify-between items-center mb-5">
      <div>
        <div className="text-[#80601F] text-[10px] font-bold tracking-widest uppercase">Bulk Upload</div>
        <div className="text-lg font-serif text-[#1C1813]">Batch Import</div>
      </div>
      <div className="px-3 py-1 bg-indigo-100 text-indigo-700 text-[9px] font-bold rounded-full">500+ Items</div>
    </div>
    {/* Upload Zone */}
    <div className="border-2 border-dashed border-[#D6B373]/30 rounded-xl p-5 text-center bg-[#F6F0E3] mb-4">
      <div className="text-2xl mb-2">📁</div>
      <div className="text-sm font-bold text-[#1C1813]">Drop Excel / CSV File</div>
      <div className="text-[9px] text-[#665E52] mt-1">or click to browse files</div>
    </div>
    {/* Progress */}
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 mb-3">
      <div className="flex justify-between items-center mb-2">
        <span className="text-[10px] font-bold text-[#1C1813]">Uploading Products...</span>
        <span className="text-[10px] font-bold text-[#80601F]">78%</span>
      </div>
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className="w-[78%] h-full bg-gradient-to-r from-[#D6B373] to-[#b0956b] rounded-full"></div>
      </div>
      <div className="flex justify-between mt-2 text-[8px] text-[#665E52]">
        <span>390 of 500 products imported</span>
        <span>~2 min remaining</span>
      </div>
    </div>
    {/* Summary Stats */}
    <div className="grid grid-cols-3 gap-2 mt-auto">
      <div className="bg-green-50 rounded-lg p-2 text-center border border-green-100">
        <div className="text-sm font-bold text-green-700">390</div>
        <div className="text-[7px] font-bold text-green-700 uppercase">Success</div>
      </div>
      <div className="bg-yellow-50 rounded-lg p-2 text-center border border-yellow-100">
        <div className="text-sm font-bold text-yellow-600">8</div>
        <div className="text-[7px] font-bold text-yellow-600 uppercase">Warnings</div>
      </div>
      <div className="bg-red-50 rounded-lg p-2 text-center border border-red-100">
        <div className="text-sm font-bold text-red-500">2</div>
        <div className="text-[7px] font-bold text-red-500 uppercase">Failed</div>
      </div>
    </div>
  </div>
);

// --- SMART SEARCH VISUAL (Wholesaler) ---
const SmartSearchVisual = () => (
  <div className="w-full h-full bg-[#F6F0E3] rounded-3xl border border-[#D6B373]/20 p-8 shadow-2xl flex flex-col relative overflow-hidden">
    <div className="flex justify-between items-center mb-6">
      <div>
        <div className="text-[#80601F] text-xs font-bold tracking-widest uppercase">Smart Search</div>
        <div className="text-lg font-serif text-[#1C1813] mt-1">Find Anything Instantly</div>
      </div>
      <div className="px-3 py-1 bg-[#D6B373] text-[#1C1813] text-[9px] font-bold rounded-full uppercase">AI Powered</div>
    </div>
    {/* Search Bar */}
    <div className="bg-[#FDFAF3] rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
      <div className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 mb-4">
        <svg className="w-4 h-4 text-[#80601F]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        <span className="text-sm text-[#6E665A]">Search jewelry by name, gender, body part...</span>
      </div>
      {/* Filter Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {['Women', 'Necklace', 'Gold 22K', 'Kundan'].map((tag, i) => (
          <span key={i} className={`px-3 py-1 rounded-full text-[10px] font-bold border ${i === 0 ? 'bg-[#D6B373] text-[#1C1813] border-[#D6B373]' : 'bg-[#D6B373]/10 text-[#80601F] border-[#D6B373]/20'}`}>
            {tag} {i > 0 && '×'}
          </span>
        ))}
      </div>
      {/* Results */}
      <div className="space-y-2">
        {[
          { name: 'Gold Choker Set', seller: 'Zaveri Bros.', weight: '45.5g', price: '₹2.8L' },
          { name: 'Kundan Necklace', seller: 'Shree Gold', weight: '38.2g', price: '₹2.1L' },
          { name: 'Temple Haar', seller: 'Mumbai Jewels', weight: '62.0g', price: '₹3.9L' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-50/50 border border-gray-100 hover:border-[#D6B373]/30 transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#D6B373]/10 to-[#D6B373]/30 flex items-center justify-center text-lg">💍</div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-bold text-[#1C1813]">{item.name}</div>
              <div className="text-[9px] text-[#6E665A]">{item.seller} · {item.weight}</div>
            </div>
            <div className="text-xs font-bold text-[#80601F]">{item.price}</div>
          </div>
        ))}
      </div>
    </div>
    <div className="mt-auto text-center text-[10px] text-[#6E665A] font-medium">Showing 3 of 142 results</div>
  </div>
);

// --- ROLE-BASED ACCESS VISUAL (Wholesaler) ---
const RoleAccessVisual = () => {
  const roles = [
    { name: 'Admin', icon: '👑', color: 'bg-red-500', perms: ['Full Access', 'Settings', 'Staff Mgmt', 'Reports'] },
    { name: 'Supervisor', icon: '🔍', color: 'bg-[#D6B373]', perms: ['Approve Products', 'View Reports', 'Edit Items'] },
    { name: 'Billing', icon: '📋', color: 'bg-blue-500', perms: ['Create Invoices', 'POS Access', 'Print Bills'] },
    { name: 'Upload', icon: '📤', color: 'bg-green-500', perms: ['Add Products', 'Upload Images', 'Edit Details'] },
  ];
  return (
    <div className="w-full h-full bg-[#FDFAF3] rounded-3xl border border-gray-200 p-8 shadow-2xl flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <div className="text-[#80601F] text-xs font-bold tracking-widest uppercase">Staff Access</div>
          <div className="text-lg font-serif text-[#1C1813] mt-1">Role-Based Permissions</div>
        </div>
        <div className="px-3 py-1 bg-[#1C1813] text-[#D6B373] text-[9px] font-bold rounded-full uppercase">4 Levels</div>
      </div>
      <div className="grid grid-cols-2 gap-3 flex-1">
        {roles.map((role, i) => (
          <div key={i} className="bg-gray-50 rounded-xl border border-gray-100 p-4 flex flex-col hover:border-[#D6B373]/30 transition-colors">
            <div className="flex items-center gap-2 mb-3">
              <div className={`w-8 h-8 ${role.color} rounded-lg flex items-center justify-center text-sm shadow-sm`}>{role.icon}</div>
              <div className="text-sm font-bold text-[#1C1813]">{role.name}</div>
            </div>
            <div className="space-y-1 flex-1">
              {role.perms.map((perm, j) => (
                <div key={j} className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0"></div>
                  <span className="text-[9px] text-[#665E52] font-medium">{perm}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 bg-gray-50 rounded-lg p-3 border border-gray-100 text-center">
        <span className="text-[9px] text-[#6E665A] font-medium">🔒 Each role sees only what they need — nothing more</span>
      </div>
    </div>
  );
};

// --- QR & BARCODE SCANNER VISUAL ---
const BarcodeVisual = () => (
  <div className="w-full h-full bg-[#1C1813] rounded-3xl border border-white/10 p-8 shadow-2xl flex flex-col relative overflow-hidden">
    <div className="flex justify-between items-center mb-6">
      <div>
        <div className="text-[#D6B373] text-xs font-bold tracking-widest uppercase">Scanner</div>
        <div className="text-lg font-serif text-white mt-1">Scan & Identify</div>
      </div>
      <div className="px-3 py-1 bg-green-500/20 text-green-400 text-[9px] font-bold rounded-full border border-green-500/30">● Active</div>
    </div>
    {/* Scanner viewport */}
    <div className="flex-1 bg-white/5 rounded-2xl border-2 border-dashed border-[#D6B373]/30 flex items-center justify-center relative mb-5 overflow-hidden">
      {/* Scan crosshair */}
      <div className="absolute inset-8 border-2 border-[#D6B373]/50 rounded-xl">
        <div className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#D6B373] rounded-tl-lg"></div>
        <div className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#D6B373] rounded-tr-lg"></div>
        <div className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#D6B373] rounded-bl-lg"></div>
        <div className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#D6B373] rounded-br-lg"></div>
      </div>
      {/* Animated scan line */}
      <div className="absolute left-10 right-10 h-0.5 bg-gradient-to-r from-transparent via-[#D6B373] to-transparent animate-pulse"></div>
      {/* Barcode in center */}
      <div className="flex flex-col items-center z-10">
        <div className="flex space-x-0.5 mb-2">
          {[3,1,2,1,3,2,1,3,1,2,3,1,2,1,3,2,1,2].map((w, i) => (
            <div key={i} className="bg-white rounded-sm" style={{ width: `${w}px`, height: '40px' }}></div>
          ))}
        </div>
        <div className="text-[10px] text-gray-400 font-mono tracking-wider">MVQ-NK-CH-001</div>
      </div>
    </div>
    {/* Scanned result */}
    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-[#D6B373]/20 flex items-center justify-center text-lg">💍</div>
        <div className="flex-1">
          <div className="text-white text-sm font-bold">Gold Choker Set — 22K</div>
          <div className="text-gray-400 text-[10px] mt-0.5">HUID: AB34XY · 45.5g · In Stock</div>
        </div>
        <div className="text-[#D6B373] font-bold text-sm">₹2.8L</div>
      </div>
    </div>
  </div>
);

// --- COLLECTIONS & CAROUSELS VISUAL ---
// --- ORDER & PAYMENT HISTORY VISUAL ---
const OrderHistoryVisual = () => (
  <div className="w-full h-full bg-[#F6F0E3] rounded-3xl border border-[#D6B373]/20 p-6 shadow-2xl flex flex-col">
    <div className="flex justify-between items-center mb-5">
      <div>
        <div className="text-[#80601F] text-[10px] font-bold tracking-widest uppercase">History</div>
        <div className="text-lg font-serif text-[#1C1813]">Orders & Payments</div>
      </div>
      <div className="flex gap-2">
        <div className="px-2 py-1 bg-[#FDFAF3] rounded-md text-[8px] font-bold text-[#4A443B] shadow-sm border border-gray-100">📅 Last 30 Days</div>
        <div className="px-2 py-1 bg-[#D6B373] rounded-md text-[8px] font-bold text-[#1C1813] shadow-sm">Export ↓</div>
      </div>
    </div>
    {/* History Table */}
    <div className="bg-[#FDFAF3] rounded-xl border border-gray-100 shadow-sm overflow-hidden flex-1">
      {/* Header Row */}
      <div className="grid grid-cols-5 gap-1 px-3 py-2 bg-gray-50 border-b border-gray-100">
        {['Order #', 'Party', 'Amount', 'Paid', 'Status'].map((h, i) => (
          <div key={i} className="text-[7px] font-bold text-[#6E665A] uppercase tracking-wider">{h}</div>
        ))}
      </div>
      {/* Data Rows */}
      {[
        { id: '#1089', party: 'Sharma Jewellers', amount: '₹4.2L', paid: '₹4.2L', status: 'Delivered', color: 'text-green-700 bg-green-50' },
        { id: '#1085', party: 'Patel & Sons', amount: '₹1.8L', paid: '₹1.5L', status: 'Partial', color: 'text-yellow-600 bg-yellow-50' },
        { id: '#1082', party: 'Mumbai Gold Co.', amount: '₹6.5L', paid: '₹6.5L', status: 'Delivered', color: 'text-green-700 bg-green-50' },
        { id: '#1079', party: 'Zaveri Exports', amount: '₹2.1L', paid: '₹0', status: 'Pending', color: 'text-red-500 bg-red-50' },
      ].map((row, i) => (
        <div key={i} className="grid grid-cols-5 gap-1 px-3 py-2 border-b border-gray-50 last:border-0">
          <div className="text-[9px] font-mono font-bold text-[#80601F]">{row.id}</div>
          <div className="text-[9px] text-[#1C1813] font-medium truncate">{row.party}</div>
          <div className="text-[9px] font-bold text-[#1C1813]">{row.amount}</div>
          <div className="text-[9px] text-[#4A443B]">{row.paid}</div>
          <div className={`text-[7px] font-bold px-1.5 py-0.5 rounded ${row.color} w-fit`}>{row.status}</div>
        </div>
      ))}
    </div>
    {/* Summary Footer */}
    <div className="mt-3 grid grid-cols-3 gap-2">
      <div className="bg-[#FDFAF3] rounded-lg p-2 text-center border border-gray-100 shadow-sm">
        <div className="text-[8px] text-[#6E665A] uppercase font-bold">Total Orders</div>
        <div className="text-sm font-bold text-[#1C1813]">1,089</div>
      </div>
      <div className="bg-[#FDFAF3] rounded-lg p-2 text-center border border-gray-100 shadow-sm">
        <div className="text-[8px] text-[#6E665A] uppercase font-bold">Revenue</div>
        <div className="text-sm font-bold text-green-700">₹3.2Cr</div>
      </div>
      <div className="bg-[#FDFAF3] rounded-lg p-2 text-center border border-gray-100 shadow-sm">
        <div className="text-[8px] text-[#6E665A] uppercase font-bold">Pending</div>
        <div className="text-sm font-bold text-orange-700">₹8.4L</div>
      </div>
    </div>
  </div>
);

const CustomOrderVisual = () => (
  <div className="w-full h-full bg-[#F6F0E3] rounded-3xl border border-[#D6B373]/20 p-6 shadow-2xl flex flex-col">
    <div className="flex justify-between items-center mb-4">
      <div>
        <div className="text-[#80601F] text-[10px] font-bold tracking-widest uppercase">Custom Order #ORD-2214</div>
        <div className="text-lg font-serif text-[#1C1813]">Bridal Set — Customer Order</div>
      </div>
      <div className="px-3 py-1 bg-green-50 text-green-700 text-[9px] font-bold rounded-full border border-green-100 uppercase">Confirmed</div>
    </div>
    {/* Status Pipeline */}
    <div className="flex items-center gap-1 mb-4">
      {['Created', 'Confirmed', 'With Karigar', 'Ready', 'Delivered'].map((step, i) => (
        <div key={step} className="flex-1 flex flex-col items-center gap-1">
          <div className={`w-full h-1.5 rounded-full ${i <= 2 ? 'bg-[#D6B373]' : 'bg-gray-200'}`} />
          <div className={`text-[7px] font-bold uppercase ${i <= 2 ? 'text-[#80601F]' : 'text-[#6E665A]'}`}>{step}</div>
        </div>
      ))}
    </div>
    {/* Items assigned to karigars */}
    <div className="bg-[#FDFAF3] rounded-xl border border-gray-100 shadow-sm overflow-hidden flex-1">
      <div className="grid grid-cols-4 gap-1 px-3 py-2 bg-gray-50 border-b border-gray-100">
        {['Item', 'Approx Wt', 'Karigar', 'Return By'].map((h) => (
          <div key={h} className="text-[7px] font-bold text-[#6E665A] uppercase tracking-wider">{h}</div>
        ))}
      </div>
      {[
        { item: 'Necklace', wt: '42 g', karigar: 'Ramesh K.', date: '12 Nov' },
        { item: 'Earrings', wt: '14 g', karigar: 'Suresh P.', date: '08 Nov' },
        { item: 'Bangles (2)', wt: '36 g', karigar: 'Ramesh K.', date: '15 Nov' },
        { item: 'Ring', wt: '6 g', karigar: 'Unassigned', date: '—' },
      ].map((row) => (
        <div key={row.item} className="grid grid-cols-4 gap-1 px-3 py-2 border-b border-gray-50 last:border-0">
          <div className="text-[9px] text-[#1C1813] font-medium">{row.item}</div>
          <div className="text-[9px] font-bold text-[#1C1813]">{row.wt}</div>
          <div className={`text-[9px] font-medium ${row.karigar === 'Unassigned' ? 'text-orange-700' : 'text-[#80601F]'}`}>{row.karigar}</div>
          <div className="text-[9px] text-[#665E52]">{row.date}</div>
        </div>
      ))}
    </div>
    <div className="flex gap-2 mt-4">
      <div className="flex-1 py-2 bg-[#1C1813] text-white text-[9px] font-bold rounded-lg text-center uppercase tracking-wider">⬇ Karigar Job Cards</div>
      <div className="flex-1 py-2 bg-[#D6B373] text-[#1C1813] text-[9px] font-bold rounded-lg text-center uppercase tracking-wider">⬇ Customer Receipt</div>
    </div>
  </div>
);

const PurchaseHistoryVisual = () => (
  <div className="w-full h-full bg-[#F6F0E3] rounded-3xl border border-[#D6B373]/20 p-6 shadow-2xl flex flex-col">
    <div className="flex justify-between items-center mb-5">
      <div>
        <div className="text-[#80601F] text-[10px] font-bold tracking-widest uppercase">Purchases</div>
        <div className="text-lg font-serif text-[#1C1813]">Purchase History</div>
      </div>
      <div className="flex gap-2">
        <div className="px-2 py-1 bg-[#D6B373] rounded-md text-[8px] font-bold text-[#1C1813] shadow-sm">+ Add Purchase</div>
      </div>
    </div>
    <div className="bg-[#FDFAF3] rounded-xl border border-gray-100 shadow-sm overflow-hidden flex-1">
      <div className="grid grid-cols-5 gap-1 px-3 py-2 bg-gray-50 border-b border-gray-100">
        {['Date', 'Supplier', 'Item', 'Weight', 'Amount'].map((h) => (
          <div key={h} className="text-[7px] font-bold text-[#6E665A] uppercase tracking-wider">{h}</div>
        ))}
      </div>
      {[
        { date: '02 Oct', supplier: 'Rajkot Bullion', item: 'Fine Gold Bar', wt: '100 g', amt: '₹7.6L' },
        { date: '28 Sep', supplier: 'Zaveri Exports', item: 'Chains (22K)', wt: '84 g', amt: '₹5.9L' },
        { date: '21 Sep', supplier: 'Jaipur Gems', item: 'Loose Rubies', wt: '12 ct', amt: '₹1.1L' },
        { date: '15 Sep', supplier: 'Patel & Sons', item: 'Silver Payal', wt: '1.2 kg', amt: '₹1.0L' },
      ].map((row) => (
        <div key={row.date + row.supplier} className="grid grid-cols-5 gap-1 px-3 py-2 border-b border-gray-50 last:border-0">
          <div className="text-[9px] text-[#665E52]">{row.date}</div>
          <div className="text-[9px] text-[#1C1813] font-medium truncate">{row.supplier}</div>
          <div className="text-[9px] text-[#1C1813] truncate">{row.item}</div>
          <div className="text-[9px] font-bold text-[#1C1813]">{row.wt}</div>
          <div className="text-[9px] font-bold text-[#80601F]">{row.amt}</div>
        </div>
      ))}
    </div>
    <div className="grid grid-cols-2 gap-3 mt-4">
      <div className="bg-[#FDFAF3] rounded-lg p-2 text-center border border-gray-100 shadow-sm">
        <div className="text-[8px] text-[#6E665A] uppercase font-bold">This Month</div>
        <div className="text-sm font-bold text-[#1C1813]">₹15.6L</div>
      </div>
      <div className="bg-[#FDFAF3] rounded-lg p-2 text-center border border-gray-100 shadow-sm">
        <div className="text-[8px] text-[#6E665A] uppercase font-bold">Suppliers</div>
        <div className="text-sm font-bold text-[#1C1813]">18</div>
      </div>
    </div>
  </div>
);

// --- MAIN COMPONENT ---

type FeatureItem = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  visual: React.ReactNode;
  edition: Edition | 'both';
};

// ═══════════════════════════════════════════════════════
//  WHOLESALER FEATURES (16 services)
// ═══════════════════════════════════════════════════════

const wholesalerFeatures: FeatureItem[] = [
  {
    id: 101,
    title: "Secure Registration & KYC Onboarding",
    subtitle: "Verified Access",
    description: "Every buyer and wholesaler undergoes mandatory KYC verification before joining the platform. Documents like PAN, GST certificate, and Aadhaar are collected and verified during onboarding — ensuring only trusted, legitimate businesses can register, browse products, and transact. This eliminates fraud risk entirely and builds a verified, high-trust wholesale network from the ground up.",
    visual: <LoginVisual />,
    edition: 'wholesalers',
  },
  {
    id: 102,
    title: "Smart Search for Buyers",
    subtitle: "Product Discovery",
    description: "Retailers can search and discover jewelry across your entire catalogue using powerful multi-filter search — by gender, body part, wholesaler name, product name, or metal type. Results are displayed instantly with images, pricing, and availability status, making product discovery fast, precise, and effortless even across thousands of listed items.",
    visual: <SmartSearchVisual />,
    edition: 'wholesalers',
  },
  {
    id: 103,
    title: "Role-Based Staff Access",
    subtitle: "Secure Operations",
    description: "Four clearly defined access levels — Product Upload, Billing, Supervision, and Admin — ensure each staff member only sees and accesses the modules their role requires. A product uploader cannot view billing data, and a billing staff cannot approve listings. This layered permission system keeps internal operations secure, organized, and free from unauthorized access.",
    visual: <RoleAccessVisual />,
    edition: 'wholesalers',
  },
  {
    id: 104,
    title: "Detailed Product Cataloging",
    subtitle: "Every Metal Type",
    description: "Separate, category-specific entry forms for Gold, Diamond (Natural & LGD), Silver, Bullion, Loose Diamonds, Loose Gems, and Semi-Precious Stones — each form captures the exact parameters relevant to that category. Upload high-resolution product images and videos, attach diamond certificates, and define specifications like purity, weight, carat, and stone details. Every product gets a complete digital identity before going live.",
    visual: <MultiCategoryHubVisual />,
    edition: 'wholesalers',
  },
  {
    id: 105,
    title: "Product Visibility Control",
    subtitle: "Supervision Approval",
    description: "No product goes live without supervisor approval — every listing passes through a review stage before becoming visible to retailers. Once live, sellers can instantly edit product details, update pricing, or disable any listing with a single click. This gives wholesalers complete, real-time control over what retailers can browse and order at any given moment.",
    visual: <ProductDashboardVisual />,
    edition: 'wholesalers',
  },
  {
    id: 106,
    title: "Inventory Management",
    subtitle: "Stock Intelligence",
    description: "Track every live product in your catalogue with built-in trend analysis that highlights fast-moving bestsellers and slow-moving items. Generate printable barcodes for each product, export full inventory data to Excel for offline analysis or auditing, and manually adjust prices for fixed-price items. The system provides a complete, real-time view of your stock value, total pieces, and product movement across categories.",
    visual: <InventoryVisual />,
    edition: 'wholesalers',
  },
  {
    id: 107,
    title: "Advanced Billing & Invoicing",
    subtitle: "Multi-Format Invoicing",
    description: "Choose from multiple invoice templates designed for every transaction type — B2C/Non-GST retail bills, B2B/GST Wholesale invoices (supporting both Effective Rate and Traditional melting/wastage calculation methods), URD invoices for old gold exchange, barcode-based quick billing, and category-specific invoices for jewelry, bullion, and loose stones. Each template auto-calculates GST, making charges, and totals — reducing manual errors to zero.",
    visual: <BillingDeskVisual />,
    edition: 'wholesalers',
  },
  {
    id: 108,
    title: "One click E-Invoice Generation",
    subtitle: "10-Second E-Invoice",
    description: "Generate fully valid, government-compliant GST E-Invoices in under 10 seconds — directly synced with the GST portal. No technical expertise or manual data entry is needed; with just one click the system auto-fills all required fields from your invoice data, generates the IRN (Invoice Reference Number), and provides a downloadable QR-coded E-Invoice. If a mistake is made, invoices can be cancelled within the 24-hour government window.",
    visual: <EInvoiceVisual />,
    edition: 'wholesalers',
  },
  {
    id: 109,
    title: "Bulk Jewelry Management",
    subtitle: "Batch Operations",
    description: "Add large quantities of jewelry to your catalogue in one go using bulk upload — enter hundreds of products entry. Generate bulk invoices and E-Invoices for multi-piece wholesale orders in a single sitting, saving hours of repetitive manual entry work that would otherwise slow down high-volume operations.",
    visual: <BulkUploadVisual />,
    edition: 'wholesalers',
  },
  {
    id: 110,
    title: "Karigar (Artisan) Management",
    subtitle: "Manufacturing Control",
    description: "A closed-loop artisan tracking system using Outward Challans (gold issued to karigar) and Inward Challans (finished goods returned). The system automatically calculates fine gold balance for every artisan, enforces mandatory signatures on every challan, and maintains a legally binding paper trail for every gram of gold that leaves and returns. This eliminates gold loss, prevents theft, and resolves the age-old problem of unaccounted karigar balances.",
    visual: <KarigarVisual />,
    edition: 'wholesalers',
  },
  {
    id: 115,
    title: "Custom Order & Job Card Management",
    subtitle: "Made-to-Order Tracking",
    description: "Much of India's jewellery business runs on orders — a customer or retailer picks a design, approximate weight and delivery date. Create the order, mark it confirmed, then assign each item to a karigar — different items can go to different karigars within one order. Set the date you expect each piece back, revoke or reassign an item if plans change, and download proper job cards for your karigars and a professional order receipt for your customer or retailer. The full order cycle, tracked end to end.",
    visual: <CustomOrderVisual />,
    edition: 'wholesalers',
  },
  {
    id: 116,
    title: "Purchase History",
    subtitle: "Purchase Records",
    description: "Record every purchase you make — what you bought, from which supplier and when. Your complete purchase history lives in one place instead of scattered bills and registers, so you always know what you bought from whom.",
    visual: <PurchaseHistoryVisual />,
    edition: 'wholesalers',
  },
  {
    id: 111,
    title: "B2B Order Tracking",
    subtitle: "Retailer Orders, End to End",
    description: "Track every order end-to-end from the moment a retailer confirms their cart — through rate finalization and locking, invoice generation, payment status updates, dispatch coordination, and final delivery. The entire lifecycle is visible in one unified dashboard. Once the rate is confirmed and locked, orders cannot be cancelled, ensuring commitment from both sides and protecting wholesalers from market fluctuation losses.",
    visual: <TrackingVisual />,
    edition: 'wholesalers',
  },
  {
    id: 112,
    title: "Client & Order History",
    subtitle: "Complete Records",
    description: "Get complete visibility over your entire client network. View your top-performing retailers ranked by order volume, track individual client payment histories and outstanding balances, and review detailed order records filtered by date range, status, or party name. Export comprehensive reports to Excel for offline analysis, meetings, or tax filing — giving wholesalers full control over their B2B relationships and receivables.",
    visual: <OrderHistoryVisual />,
    edition: 'wholesalers',
  },
  {
    id: 113,
    title: "QR & Barcode Scanner Support",
    subtitle: "Scan-Based Operations",
    description: "Generate unique QR codes and barcodes for every product in your inventory — and scan them instantly using any device camera or a dedicated barcode scanner. Scanning a product instantly pulls up its complete details, pricing, and stock status. Use barcode scanning during billing to add items to invoices in seconds, during stock audits to verify physical inventory against digital records, and during dispatch to confirm the right products are being shipped to the right retailer.",
    visual: <BarcodeVisual />,
    edition: 'wholesalers',
  },
  {
    id: 114,
    title: "Excel Export",
    subtitle: "Data Export",
    description: "Download all your business data — daily sales reports, purchase records, stock summaries, GST filings, and transaction histories — as clean, structured Excel files ready for your accountant or CA. Filter exports by date range, category, party, or transaction type to get exactly the data you need for compliance, auditing, or business analysis.",
    visual: <ExcelVisual />,
    edition: 'wholesalers',
  },
];

// ═══════════════════════════════════════════════════════
//  RETAILER FEATURES (12 services)
// ═══════════════════════════════════════════════════════

const retailerFeatures: FeatureItem[] = [
  {
    id: 201,
    title: "Secure Registration & Authentication",
    subtitle: "Verified Access",
    description: "Every retailer goes through a strictly monitored registration gateway. The system verifies business credentials and identity documents to ensure only legitimate jewelers can access the platform — maintaining a trusted business environment.",
    visual: <LoginVisual />,
    edition: 'retailers',
  },
  {
    id: 202,
    title: "Homepage & Marketplace Navigation",
    subtitle: "Central Marketplace",
    description: "A central marketplace to browse wholesalers' inventory, view product details, place orders, and manage your wishlist and cart. Advanced search filters and transparent seller profiles with ratings make sourcing easy and reliable.",
    visual: <B2BEcommerceStoreVisual />,
    edition: 'retailers',
  },
  {
    id: 203,
    title: "Inventory Management",
    subtitle: "Smart Stock",
    description: "A real-time product catalog tracking every item from safe vault to display tray. Analytics highlight slow-moving and fast-selling designs to guide purchasing. Auto-generates two Excel reports — one for CA/tax compliance and one for internal auditing.",
    visual: <InventoryVisual />,
    edition: 'retailers',
  },
  {
    id: 204,
    title: "Customer Management",
    subtitle: "Digital CRM",
    description: "Replaces paper registers with a centralized digital customer database. Track purchase histories, identify loyal repeat clients, and run targeted marketing campaigns with exclusive designs and offers sent directly to existing customers.",
    visual: <PartyManagementVisual />,
    edition: 'retailers',
  },
  {
    id: 205,
    title: "URD (Unregistered Dealer) Purchase & Exchanges",
    subtitle: "Old Gold Handling",
    description: "Auto-generates government-compliant URD purchase invoices for old gold buying. For exchanges, enter the old invoice number and the software automatically deducts the URD value from the new bill — one seamless workflow.",
    visual: <URDVisual />,
    edition: 'retailers',
  },
  {
    id: 206,
    title: "Billing & Invoicing",
    subtitle: "Invoice & POS",
    description: "Professional branded invoices with your store's name and logo. Auto GST calculations, daily gold rate entry, flexible making charges, and estimated wastage per article before finalizing. Every invoice is linked to the customer's profile.",
    visual: <BillingDeskVisual />,
    edition: 'retailers',
  },
  {
    id: 207,
    title: "Quotations",
    subtitle: "Purchase Estimates",
    description: "Generate formal quotations for large purchases like wedding jewelry sets — with item-wise breakdown, weights, and estimated totals. Customers can submit these to banks for gold loan or purchase financing.",
    visual: <QuotationVisual />,
    edition: 'retailers',
  },
  {
    id: 208,
    title: "Karigar (Artisan) Management",
    subtitle: "Manufacturing Control",
    description: "Closed-loop tracking with Outward and Inward Challans for fine gold issued to and returned by artisans. Automatic balance deduction, mandatory dual signatures, and a legally binding paper trail — eliminating gold loss during manufacturing.",
    visual: <KarigarVisual />,
    edition: 'retailers',
  },
  {
    id: 211,
    title: "Custom Order & Job Card Management",
    subtitle: "Made-to-Order Tracking",
    description: "Much of India's jewellery business runs on orders — a customer picks a design, approximate weight and delivery date. Create the order, mark it confirmed, then assign each item to a karigar — different items can go to different karigars within one order. Set the date you expect each piece back, revoke or reassign an item if plans change, and download proper job cards for your karigars and a professional order receipt for your customer. The full order cycle, tracked end to end.",
    visual: <CustomOrderVisual />,
    edition: 'retailers',
  },
  {
    id: 212,
    title: "Purchase History",
    subtitle: "Purchase Records",
    description: "Record every purchase you make — what you bought, from which supplier and when. Your complete purchase history lives in one place instead of scattered bills and registers, so you always know what you bought from whom.",
    visual: <PurchaseHistoryVisual />,
    edition: 'retailers',
  },
  {
    id: 209,
    title: "QR & Barcode Scanner Support",
    subtitle: "Scan-Based Operations",
    description: "Generate QR codes and barcodes for every product. Scan them at the billing counter to add items instantly, during stock audits to reconcile records, or when processing returns for quick product identification.",
    visual: <BarcodeVisual />,
    edition: 'retailers',
  },
  {
    id: 210,
    title: "Excel Export",
    subtitle: "Data Export",
    description: "Download daily sales, purchase records, stock summaries, and GST data as structured Excel files ready for your CA. Filter by date, category, or transaction type for compliance, auditing, or business reviews.",
    visual: <ExcelVisual />,
    edition: 'retailers',
  },
];

export default function ServicesScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeEdition, setActiveEdition] = useState<Edition>('retailers');
  // Phones: which module is expanded in the list (-1 = none).
  const [openIndex, setOpenIndex] = useState(0);
  const toggleModule = useCallback((index: number, row: HTMLElement) => {
    setOpenIndex((cur) => (cur === index ? -1 : index));
    // Keep the tapped row in view once the previous one collapses.
    requestAnimationFrame(() => {
      const top = row.getBoundingClientRect().top;
      if (top < 80) window.scrollTo({ top: window.scrollY + top - 130, behavior: 'smooth' });
    });
  }, []);
  const scrollTriggersRef = useRef<ScrollTrigger[]>([]);

  const features = activeEdition === 'retailers' ? retailerFeatures : wholesalerFeatures;

  // Clean up and recreate ScrollTriggers when edition changes
  useEffect(() => {
    // Small delay to let DOM update with new edition features
    const timer = setTimeout(() => {
      // Kill old triggers
      scrollTriggersRef.current.forEach(st => st.kill());
      scrollTriggersRef.current = [];

      const sections = gsap.utils.toArray<HTMLElement>('.service-step');
      sections.forEach((section, index) => {
        const st = ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
        scrollTriggersRef.current.push(st);
      });

      ScrollTrigger.refresh();
    }, 100);

    return () => {
      clearTimeout(timer);
      scrollTriggersRef.current.forEach(st => st.kill());
      scrollTriggersRef.current = [];
    };
  }, [activeEdition]);

  // Deep links: /services#retailers and /services#wholesalers open the matching edition
  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash !== 'retailers' && hash !== 'wholesalers') return;
      setActiveEdition(hash);
      setActiveIndex(0);
      containerRef.current?.scrollIntoView({ behavior: 'smooth' });
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const handleEditionChange = useCallback((edition: Edition) => {
    setActiveEdition(edition);
    setActiveIndex(0);
    setOpenIndex(0);
    // Scroll to top of the services section
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const scrollTop = window.scrollY + rect.top - 120;
      window.scrollTo({ top: scrollTop, behavior: 'smooth' });
    }
  }, []);

  return (
    <div ref={containerRef} id={activeEdition} className="scroll-mt-24 relative w-full bg-[#FDFAF3] py-10 md:py-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* ── EDITION TOGGLE ── */}
        <div className="flex justify-center mb-8 md:mb-16">
          <div className="relative inline-flex items-center bg-white/90 backdrop-blur-md border border-[#D6B373]/20 rounded-2xl p-1.5 shadow-lg shadow-black/5">
            {/* Sliding pill indicator */}
            <div
              className={`absolute top-1.5 bottom-1.5 w-[calc(50%-3px)] rounded-xl bg-[#80601F] shadow-md transition-all duration-300 ease-out ${
                activeEdition === 'retailers'
                  ? 'left-1.5'
                  : 'left-[calc(50%+1.5px)]'
              }`}
            />
            <button
              type="button"
              aria-pressed={activeEdition === 'retailers'}
              onClick={() => handleEditionChange('retailers')}
              className={`relative z-10 flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors duration-300 rounded-xl ${
                activeEdition === 'retailers' ? 'text-[#FFFDF8]' : 'text-[#4A443B] hover:text-[#80601F]'
              }`}
            >
              <Store className="w-4 h-4" />
              Retailers
            </button>
            <button
              type="button"
              aria-pressed={activeEdition === 'wholesalers'}
              onClick={() => handleEditionChange('wholesalers')}
              className={`relative z-10 flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors duration-300 rounded-xl ${
                activeEdition === 'wholesalers' ? 'text-[#FFFDF8]' : 'text-[#4A443B] hover:text-[#80601F]'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Wholesalers
            </button>
          </div>
        </div>

        {/* ── PHONES: a tap-to-open list, one module at a time ── */}
        <ol className="md:hidden border-t border-[#1C1813]/10">
          {features.map((feature, index) => {
            const open = openIndex === index;
            return (
              <li key={feature.id} className="border-b border-[#1C1813]/10">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={(e) => toggleModule(index, e.currentTarget)}
                  className="w-full flex items-center gap-4 py-5 text-left"
                >
                  <span className="text-[#80601F] text-sm tabular-nums w-6 shrink-0">{String(index + 1).padStart(2, '0')}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-xl font-serif text-[#1C1813] leading-snug">{feature.title}</span>
                    <span className="block text-sm text-[#6E665A] mt-0.5">{feature.subtitle}</span>
                  </span>
                  <ChevronDown className={`w-5 h-5 text-[#80601F] shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && (
                  <div className="pb-8 pl-10">
                    <p className="text-[#4A443B] text-base leading-relaxed">{feature.description}</p>
                    <ScaledVisual>{feature.visual}</ScaledVisual>
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        {/* ── SCROLLING CONTENT (larger screens) ── */}
        <div className="hidden md:flex flex-row gap-12">
          {/* LEFT COLUMN: SCROLLING TEXT */}
          <div className="w-1/2 py-[10vh]">
            {features.map((feature, index) => (
              <div key={feature.id} className="service-step py-10 md:py-0 md:min-h-[80vh] flex flex-col justify-center">
                <div className={`transition-all duration-500 ${activeIndex === index ? 'opacity-100 translate-x-0' : 'md:opacity-30 md:-translate-x-4'}`}>
                  <p className="text-[#80601F] text-sm font-bold tracking-[0.2em] uppercase mb-4">
                    {feature.subtitle}
                  </p>
                  <h2 className="text-3xl md:text-5xl font-serif text-[#1C1813] mb-6">
                    {feature.title}
                  </h2>
                  <p className="text-[#665E52] text-lg leading-relaxed max-w-md">
                    {feature.description}
                  </p>
                </div>
                {/* Phones: the visual sits under its text, scaled to the column width */}
                <ScaledVisual>{feature.visual}</ScaledVisual>
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN: STICKY VISUAL */}
          <div aria-hidden="true" className="hidden md:block w-1/2 relative">
            <div className="sticky top-24 h-[600px] w-full perspective-1000">
              
              {/* Render Active Visual with Transition */}
              {features.map((feature, index) => (
                <div 
                  key={feature.id}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out transform
                    ${activeIndex === index 
                      ? 'opacity-100 translate-y-0 scale-100 rotate-0 pointer-events-auto' 
                      : index < activeIndex 
                        ? 'opacity-0 -translate-y-10 scale-95 pointer-events-none' 
                        : 'opacity-0 translate-y-10 scale-95 pointer-events-none'
                    }
                  `}
                >
                  {feature.visual}
                </div>
              ))}

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
