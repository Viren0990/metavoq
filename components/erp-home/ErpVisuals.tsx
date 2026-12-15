import React from 'react';

// ERP screen mock-ups (560×600), shared by the /erp hero fan and the features scroller.

export const InventoryVisual = () => {
  const stockCategories = [
    { name: "Gold", symbol: "Au" },
    { name: "Diamond", symbol: "Di" },
    { name: "Gemstones", symbol: "Gm" },
    { name: "Platinum", symbol: "Pt" },
    { name: "Silver", symbol: "Ag" },
    { name: "Titanium", symbol: "Ti" },
    { name: "Semi Prec.", symbol: "Sp" },
  ];

  return (
    <div className="w-full h-full bg-[#ECE6DA] rounded-3xl border border-[#C6A87C]/20 p-8 flex flex-col relative overflow-hidden shadow-2xl">
      <div className="absolute top-0 left-0 w-full h-1 bg-[#C6A87C]/30" />
      <div className="flex justify-between items-center mb-8">
        <div className="text-[#715522] text-xs font-bold tracking-widest uppercase">Live Stock View</div>
        <div className="px-3 py-1 bg-[#16130F] text-[#C6A87C] text-[10px] tracking-wider font-bold rounded-full border border-[#C6A87C]/30 shadow-sm uppercase">Active Scanner</div>
      </div>
      <div className="grid grid-cols-4 gap-3">
         {stockCategories.map((cat, i) => (
           <div key={i} className="h-24 rounded-xl border border-[#C6A87C]/20 bg-[#F5F1E8] flex flex-col items-center justify-center shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group cursor-pointer p-1 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#C6A87C]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="text-2xl mb-1 font-serif text-[#715522] group-hover:scale-110 transition-transform duration-300 z-10">{cat.symbol}</div>
              <div className="text-[#665E52] group-hover:text-[#16130F] transition-colors text-[9px] font-bold uppercase tracking-wider text-center z-10">{cat.name}</div>
           </div>
         ))}
         {[...Array(5)].map((_, i) => (
           <div key={`empty-${i}`} className="h-24 rounded-xl border border-dashed border-gray-200 bg-gray-50/50 flex flex-col items-center justify-center">
              <div className="text-gray-300 font-light text-xl">+</div>
           </div>
         ))}
      </div>
      <div className="mt-auto flex justify-between items-center text-sm text-[#665E52] bg-[#F5F1E8] p-4 rounded-xl border shadow-sm">
         <div>
           <div className="text-xs uppercase font-bold text-[#6E665A]">Total Pieces</div>
           <div className="font-bold text-[#16130F] text-lg">570</div>
         </div>
         <div className="text-right">
           <div className="text-xs uppercase font-bold text-[#6E665A]">Stock Value</div>
           <div className="font-bold text-[#715522] text-lg">₹4.2 Cr</div>
         </div>
      </div>
    </div>
  );
};

export const BillingDeskVisual = () => (
  <div className="w-full h-full bg-[#ECE6DA] rounded-3xl border border-gray-200 p-6 shadow-2xl flex flex-col relative">
    <div className="flex justify-between items-center mb-4">
      <div className="text-[#715522] font-bold text-xs tracking-widest uppercase">Billing & POS</div>
      <div className="px-2 py-1 bg-[#16130F] text-white text-[10px] rounded flex items-center gap-1 font-bold shadow-md">
        <span>LIVE RATE:</span>
        <span className="text-[#C6A87C]">₹6,200/g</span>
      </div>
    </div>

    <div className="bg-[#F5F1E8] rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
      <div className="flex justify-between items-end border-b border-gray-100 pb-3 mb-3">
        <div>
          <div className="text-[10px] text-[#6E665A] uppercase font-bold tracking-wider">Customer Info</div>
          <div className="font-bold text-[#16130F] mt-1 text-sm">Mrs. Anjali Sharma</div>
          <div className="text-[10px] text-[#665E52] mt-1">+91 99887 76655 | PAN: ABCDE1234F</div>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between font-bold text-[#16130F] text-sm">
          <span>1. Gold Choker Set (22K)</span>
          <span>₹2,45,000</span>
        </div>
        <div className="flex justify-between text-[10px] text-[#665E52] ml-3">
          <span>Net: 35.2g | MC: 12% | Stone: ₹15k</span>
        </div>
      </div>
    </div>

    <div className="bg-[#F5F1E8] rounded-xl shadow-sm border border-gray-100 p-4 mb-4 flex-1">
      <div className="flex justify-between text-xs text-[#665E52] mb-2 font-medium"><span>Subtotal</span><span>₹2,45,000</span></div>
      <div className="flex justify-between text-xs text-green-800 font-bold mb-2"><span>Festive Discount</span><span>-₹5,000</span></div>
      <div className="flex justify-between text-xs text-[#665E52] mb-3 border-b border-gray-100 pb-3 font-medium"><span>GST (3%) on ₹2.40L</span><span>₹7,200</span></div>
      <div className="flex justify-between items-center text-[#16130F] pt-1">
        <span className="text-xs font-bold uppercase tracking-wider text-[#6E665A]">Net Payable</span>
        <span className="text-2xl font-black text-[#16130F]">₹2,47,200</span>
      </div>
    </div>

    {/* Action Buttons: Invoice Generation, Print, Download */}
    <div className="mt-auto grid grid-cols-2 gap-3">
      <div className="col-span-2 h-11 bg-[#16130F] text-white rounded-xl flex items-center justify-center font-bold shadow-lg shadow-black/20 cursor-pointer hover:bg-black transition-colors text-sm">
        Generate Final Invoice
      </div>
      <div className="h-10 bg-[#F5F1E8] border border-gray-200 text-gray-700 rounded-lg flex items-center justify-center text-xs font-bold gap-2 cursor-pointer hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-sm">
        <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
        Download PDF
      </div>
      <div className="h-10 bg-[#F5F1E8] border border-gray-200 text-gray-700 rounded-lg flex items-center justify-center text-xs font-bold gap-2 cursor-pointer hover:bg-gray-50 hover:border-gray-300 transition-colors shadow-sm">
        <svg className="w-4 h-4 text-[#665E52]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
        Print (A4 / Thermal)
      </div>
    </div>
  </div>
);

export const B2BEcommerceStoreVisual = () => (
  <div className="w-full h-full bg-white rounded-3xl border border-gray-200 p-6 shadow-2xl flex flex-col relative overflow-hidden">
    {/* Browser Chrome */}
    <div className="bg-[#16130F] rounded-xl px-4 py-2 flex items-center gap-2 mb-4">
      <div className="flex gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
      </div>
      <div className="flex-1 bg-white/10 rounded-md h-5 mx-2 flex items-center px-3">
        <span className="text-[9px] text-gray-400">🔒 metavoq.com/b2b-store</span>
      </div>
    </div>

    {/* Store Header */}
    <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-100">
      <div>
        <div className="text-[#715522] text-[10px] font-bold tracking-widest uppercase">B2B eCommerce</div>
        <div className="text-lg font-serif text-[#16130F]">Digital Wholesale Store</div>
      </div>
      <div className="flex gap-3 items-center">
        <div className="relative">
          <div className="text-[9px] text-gray-500 flex items-center gap-1">❤️ <span className="font-bold">12</span></div>
        </div>
        <div className="relative">
          <div className="text-[9px] text-gray-500 flex items-center gap-1">🛒 <span className="font-bold text-[#715522]">5</span></div>
        </div>
        <div className="w-7 h-7 rounded-full bg-[#C6A87C]/10 flex items-center justify-center text-[9px]">👤</div>
      </div>
    </div>

    {/* Filter Bar */}
    <div className="flex gap-2 mb-4 overflow-hidden">
      {['All', 'Gold 22K', 'Diamond', 'Necklace', 'Rings'].map((f, i) => (
        <div key={i} className={`px-3 py-1 rounded-full text-[9px] font-bold whitespace-nowrap ${i === 0 ? 'bg-[#C6A87C] text-[#16130F]' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
          {f}
        </div>
      ))}
    </div>

    {/* Product Grid */}
    <div className="grid grid-cols-3 gap-3 flex-1 mb-4">
      {[
        { name: 'Gold Choker Set', price: '₹2.8L', tag: '22K', fav: true },
        { name: 'Diamond Studs', price: '₹85,000', tag: '1.2ct', fav: false },
        { name: 'Temple Necklace', price: '₹3.2L', tag: '22K', fav: true },
      ].map((item, i) => (
        <div key={i} className="bg-[#ECE6DA] rounded-xl p-2.5 border border-gray-100 flex flex-col group/card hover:border-[#C6A87C]/30 transition-colors cursor-pointer">
          <div className="h-16 bg-gradient-to-br from-gray-50 to-[#C6A87C]/10 rounded-lg flex items-center justify-center mb-2 relative">
            <span className="text-xl">💍</span>
            {item.fav && <div className="absolute top-1 right-1 text-red-500 text-[8px]">❤️</div>}
          </div>
          <div className="text-[9px] font-bold text-[#16130F] truncate">{item.name}</div>
          <div className="flex justify-between items-center mt-1">
            <span className="text-[8px] text-[#715522] font-bold">{item.tag}</span>
            <span className="text-[9px] font-black text-[#16130F]">{item.price}</span>
          </div>
          <div className="mt-1.5 h-5 bg-[#16130F] rounded text-[7px] text-white flex items-center justify-center font-bold opacity-0 group-hover/card:opacity-100 transition-opacity">
            Add to Cart
          </div>
        </div>
      ))}
    </div>

    {/* Checkout Flow Steps */}
    <div className="bg-[#ECE6DA] rounded-xl p-3 border border-[#C6A87C]/20">
      <div className="flex items-center justify-between mb-2">
        {['Browse', 'Wishlist', 'Cart', 'Checkout', 'Track'].map((step, i) => (
          <React.Fragment key={i}>
            <div className={`text-[7px] font-bold px-1.5 py-0.5 rounded-full ${i < 3 ? 'bg-[#C6A87C] text-[#16130F]' : 'bg-gray-200 text-gray-700'}`}>
              {step}
            </div>
            {i < 4 && <div className={`w-4 h-0.5 ${i < 2 ? 'bg-[#C6A87C]' : 'bg-gray-200'}`}></div>}
          </React.Fragment>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <div className="text-[8px] text-gray-600">⭐ Rate & Review sellers • 📄 Download GST invoices</div>
        <div className="text-[9px] font-bold text-[#715522]">24/7 Open</div>
      </div>
    </div>
  </div>
);

export const KarigarVisual = () => (
  <div className="w-full h-full bg-[#ECE6DA] rounded-3xl border border-[#C6A87C]/20 p-6 shadow-2xl flex flex-col">
    <div className="flex justify-between items-center mb-5">
      <div>
        <div className="text-[#715522] text-[10px] font-bold tracking-widest uppercase">Karigar Management</div>
        <div className="text-lg font-serif text-[#16130F]">Artisan Network</div>
      </div>
      <div className="w-9 h-9 rounded-full bg-[#F5F1E8] flex items-center justify-center shadow border border-gray-100 text-sm">🔨</div>
    </div>
    {/* Karigar Profile Card */}
    <div className="bg-[#F5F1E8] rounded-xl border border-gray-100 p-4 mb-3 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-lg flex-shrink-0">👨‍🔧</div>
        <div className="flex-1">
          <div className="text-sm font-bold text-[#16130F]">Ramesh Soni</div>
          <div className="text-[9px] text-[#665E52]">Firm: Soni Jewellery Works · Jaipur</div>
          <div className="flex gap-2 mt-1.5">
            <div className="text-[7px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold">Aadhaar ✓</div>
            <div className="text-[7px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded font-bold">PAN ✓</div>
            <div className="text-[7px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-bold">GST ✓</div>
          </div>
        </div>
      </div>
    </div>
    {/* Challan Summary */}
    <div className="grid grid-cols-2 gap-2 mb-3">
      <div className="bg-[#F5F1E8] rounded-lg p-3 border border-gray-100 shadow-sm text-center">
        <div className="text-[8px] text-[#6E665A] uppercase font-bold tracking-wider">Outward Challans</div>
        <div className="text-xl font-bold text-[#715522] mt-1">23</div>
        <div className="text-[8px] text-[#665E52] mt-0.5">Gold: 450g sent</div>
      </div>
      <div className="bg-[#F5F1E8] rounded-lg p-3 border border-gray-100 shadow-sm text-center">
        <div className="text-[8px] text-[#6E665A] uppercase font-bold tracking-wider">Inward Challans</div>
        <div className="text-xl font-bold text-emerald-600 mt-1">18</div>
        <div className="text-[8px] text-[#665E52] mt-0.5">Items: 42 received</div>
      </div>
    </div>
    {/* Recent Activity */}
    <div className="bg-[#F5F1E8] rounded-lg p-3 border border-gray-100 shadow-sm mt-auto">
      <div className="text-[8px] text-[#6E665A] uppercase font-bold tracking-wider mb-2">Recent Transactions</div>
      <div className="space-y-1.5">
        <div className="flex justify-between text-[9px]"><span className="text-[#4A443B]">Outward: 22K Gold 85g</span><span className="text-orange-700 font-bold">Sent</span></div>
        <div className="flex justify-between text-[9px]"><span className="text-[#4A443B]">Inward: 5 Necklaces</span><span className="text-green-800 font-bold">Received</span></div>
        <div className="flex justify-between text-[9px]"><span className="text-[#4A443B]">Invoice: ₹28,500 Labour</span><span className="text-[#715522] font-bold">Paid</span></div>
      </div>
    </div>
  </div>
);
