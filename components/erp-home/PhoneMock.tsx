import { Jewel } from './ErpVisuals';

// Phone hero: a billing screen drawn at phone size (not a shrunk desktop screen) in a phone
// frame, with two notification cards floating over its edges. Decorative, sample data only.

function Item({ kind, name, meta, amount, selected }: { kind: number; name: string; meta: string; amount: string; selected?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 ${selected ? 'bg-[#FAF1DC] ring-1 ring-[#D6B373]' : 'bg-white ring-1 ring-[#1C1813]/[0.07]'}`}>
      <div className="w-9 h-9 shrink-0 rounded-lg bg-[#FFFDF8] ring-1 ring-[#1C1813]/[0.08] p-1"><Jewel kind={kind} /></div>
      <div className="min-w-0 flex-1">
        <div className="text-[12px] font-medium text-[#1C1813] truncate">{name}</div>
        <div className="text-[10px] text-[#6E665A] truncate">{meta}</div>
      </div>
      <div className="text-[12px] font-semibold text-[#1C1813] tabular-nums">{amount}</div>
    </div>
  );
}

export default function PhoneMock() {
  return (
    <div aria-hidden="true" className="relative w-[244px] mx-auto">
      {/* Phone */}
      <div className="erp-rise relative rounded-[38px] bg-[#1C1813] p-[7px] shadow-[0_30px_60px_-20px_rgba(60,40,10,.55),0_0_0_1px_rgba(214,179,115,.35)]" style={{ animationDelay: '450ms' }}>
        <div className="relative rounded-[31px] bg-[#FBF8F1] overflow-hidden h-[470px]">
          {/* Status bar + notch */}
          <div className="flex items-center justify-between px-6 pt-2.5 text-[10px] font-semibold text-[#1C1813]">
            <span>9:41</span>
            <span className="absolute left-1/2 top-2 -translate-x-1/2 w-[74px] h-[20px] rounded-full bg-[#1C1813]" />
            <span className="flex items-center gap-1">
              <span className="w-3.5 h-2 rounded-[2px] border border-[#1C1813]/70" />
            </span>
          </div>

          {/* App bar */}
          <div className="flex items-center justify-between px-4 pt-4 pb-3">
            <div>
              <div className="font-[family-name:var(--font-michroma)] text-[8px] tracking-[0.18em] text-[#80601F]">METAVOQ</div>
              <div className="text-[17px] font-semibold text-[#1C1813] leading-tight mt-0.5">New bill</div>
            </div>
            <div className="text-[10px] text-[#6E665A] text-right leading-tight">Pune showroom<br /><span className="text-[#1C1813]">Counter 2</span></div>
          </div>

          <div className="px-3.5 space-y-2">
            {/* Customer */}
            <div className="flex items-center gap-2.5 rounded-xl bg-white ring-1 ring-[#1C1813]/[0.07] px-2.5 py-2">
              <div className="w-8 h-8 rounded-full bg-[#80601F] text-[#FFFDF8] text-[11px] font-semibold flex items-center justify-center">AS</div>
              <div className="flex-1">
                <div className="text-[12px] font-medium text-[#1C1813]">Anjali Sharma</div>
                <div className="text-[10px] text-[#6E665A]">+91 98XXX XX655 · PAN on file</div>
              </div>
            </div>

            <Item kind={1} name="Gold choker" meta="22K · 35.200 g" amount="4,38,900" selected />
            <Item kind={3} name="Diamond studs" meta="18K · 0.42 ct" amount="68,500" />

            {/* Totals */}
            <div className="rounded-xl bg-white ring-1 ring-[#1C1813]/[0.07] px-3 py-2.5 space-y-1 text-[10.5px] text-[#6E665A]">
              <div className="flex justify-between"><span>Subtotal</span><span className="tabular-nums">5,07,400</span></div>
              <div className="flex justify-between"><span>CGST + SGST 3%</span><span className="tabular-nums">15,072</span></div>
              <div className="flex justify-between"><span>Discount</span><span className="tabular-nums">−5,000</span></div>
              <div className="flex justify-between items-baseline pt-1.5 mt-1 border-t border-[#1C1813]/10">
                <span className="text-[12px] text-[#1C1813] font-medium">Total</span>
                <span className="text-[18px] font-semibold text-[#1C1813] tabular-nums">₹5,17,472</span>
              </div>
            </div>

            <div className="rounded-xl bg-[#80601F] text-[#FFFDF8] text-center text-[12px] font-semibold py-2.5">Save &amp; print</div>
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <div className="erp-float absolute -right-[54px] top-[104px] w-[146px] rounded-2xl bg-white/95 backdrop-blur px-3 py-2.5 shadow-[0_14px_30px_-12px_rgba(60,40,10,.45)] ring-1 ring-[#1C1813]/[0.06] rotate-3" style={{ animationDelay: '.3s' }}>
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 shrink-0 rounded-full bg-[#E5F2E6] text-[#2F7A3A] text-[12px] font-bold flex items-center justify-center">✓</span>
          <div className="leading-tight">
            <div className="text-[11px] font-semibold text-[#1C1813]">E-invoice ready</div>
            <div className="text-[9.5px] text-[#6E665A]">IRN generated</div>
          </div>
        </div>
      </div>

      <div className="erp-float absolute -left-[56px] top-[214px] w-[146px] rounded-2xl bg-white/95 backdrop-blur px-3 py-2.5 shadow-[0_14px_30px_-12px_rgba(60,40,10,.45)] ring-1 ring-[#1C1813]/[0.06] -rotate-3" style={{ animationDelay: '1.6s' }}>
        <div className="text-[9.5px] text-[#6E665A]">Karigar · RC-0198</div>
        <div className="text-[11px] font-semibold text-[#1C1813] mt-0.5">5 necklaces received</div>
        <div className="text-[13px] font-semibold text-[#80601F] tabular-nums mt-0.5">78.420 g</div>
      </div>
    </div>
  );
}
