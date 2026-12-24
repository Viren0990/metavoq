import React from 'react';

// ERP screen mock-ups (560×600), shared by the hero fan and the features scroller.
// Drawn like real software screens: one app bar, plain tables, sentence-case labels,
// gold only for the primary action. Sample data only.

const INK = 'text-[#1C1813]';
const MUTED = 'text-[#6E665A]';
// One "selected" row per screen, as if someone is working on it.
const ROW = 'border-t border-[#1C1813]/[0.07]';
const ROW_SEL = 'border-t border-transparent';
// Painted on the whole row at once (cell backgrounds leave seams when the screens are scaled).
const SEL_STYLE = { boxShadow: 'inset 3px 0 0 #B8913F, inset 0 0 0 999px #FAF1DC' };

function AppWindow({ screen, children }: { screen: string; children: React.ReactNode }) {
  return (
    <div className="w-full h-full bg-white rounded-2xl border border-[#1C1813]/10 shadow-2xl flex flex-col overflow-hidden text-[13px]">
      <div className="flex items-center h-12 px-5 border-b border-[#1C1813]/10 bg-white shrink-0">
        <div className="flex items-center gap-3">
          <span className="font-[family-name:var(--font-michroma)] text-[11px] tracking-[0.12em] text-[#80601F]">METAVOQ</span>
          <span className="w-px h-4 bg-[#80601F]/25" />
          <span className={`font-medium ${INK}`}>{screen}</span>
        </div>
      </div>
      <div className="flex-1 flex flex-col p-5 min-h-0">{children}</div>
    </div>
  );
}

function Thumb({ kind, size = 28 }: { kind: number; size?: number }) {
  return (
    <span className="inline-block shrink-0 rounded-md bg-white border border-[#1C1813]/10 p-0.5" style={{ width: size, height: size }}>
      <Jewel kind={kind} />
    </span>
  );
}

function Chip({ tone, children }: { tone: 'green' | 'amber' | 'gold'; children: React.ReactNode }) {
  const c = { green: 'bg-[#E7F0E4] text-[#2F5D2A]', amber: 'bg-[#F7EBD5] text-[#7A4E0E]', gold: 'bg-[#F6F0E3] text-[#80601F]' }[tone];
  return <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-medium ${c}`}>{children}</span>;
}

/** Simple gold line drawings standing in for product photos. */
export function Jewel({ kind }: { kind: number }) {
  const g = { fill: 'none', stroke: '#A8822F', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const shapes = [
    <g key="n" {...g}><path d="M22 18 C24 44 40 56 50 56 C60 56 76 44 78 18" /><path d="M30 34 l-3 4 M38 44 l-2 5 M50 48 v6 M62 44 l2 5 M70 34 l3 4" /><path d="M50 56 l-5 7 5 7 5-7 z" /></g>,
    <g key="c" {...g}><path d="M20 26 C30 46 70 46 80 26" /><path d="M22 31 C32 52 68 52 78 31" />{[30, 40, 50, 60, 70].map((x, i) => <circle key={i} cx={x} cy={i === 2 ? 49 : i % 4 === 0 ? 42 : 47} r="2.6" />)}</g>,
    <g key="b" {...g}><ellipse cx="42" cy="40" rx="20" ry="20" /><ellipse cx="42" cy="40" rx="15" ry="15" /><ellipse cx="58" cy="40" rx="20" ry="20" /></g>,
    <g key="s" {...g}><path d="M36 32 l-7 8 7 9 7-9 z M29 40 h14" /><path d="M64 32 l-7 8 7 9 7-9 z M57 40 h14" /></g>,
    <g key="r" {...g}><path d="M18 46 C30 30 40 54 50 38 C60 22 70 50 82 34" /><path d="M18 50 C30 34 40 58 50 42 C60 26 70 54 82 38" /></g>,
    <g key="g" {...g}><ellipse cx="50" cy="46" rx="16" ry="14" /><path d="M43 33 l7-9 7 9 z M43 33 h14" /></g>,
  ];
  return <svg viewBox="0 0 100 80" className="w-full h-full" aria-hidden="true">{shapes[kind % shapes.length]}</svg>;
}

function Tabs({ items, active = 0 }: { items: string[]; active?: number }) {
  return (
    <div className="flex gap-5 border-b border-[#1C1813]/10 mb-4">
      {items.map((t, i) => (
        <span key={t} className={`pb-2 -mb-px ${i === active ? `${INK} font-medium border-b-2 border-[#80601F]` : MUTED}`}>{t}</span>
      ))}
    </div>
  );
}

export const InventoryVisual = () => {
  const rows = [
    ['GN-1041', 'Temple necklace', '22K', '48.210', 'K7M2QX', 0],
    ['GR-2213', 'Ladies ring', '22K', '4.860', 'P3D8LA', 5],
    ['DE-0587', 'Diamond studs', '18K', '2.140', 'H9T4WB', 3],
    ['GB-1190', 'Bangles (pair)', '22K', '32.600', 'Z5N1RC', 2],
    ['SC-0342', 'Silver anklets', '92.5', '61.300', '—', 4],
    ['GC-0876', 'Rope chain', '22K', '20.050', 'M2V6KE', 4],
    ['PR-0055', 'Platinum band', '950', '6.420', '—', 5],
  ];
  return (
    <AppWindow screen="Stock">
      <div className="flex items-center gap-2 mb-4">
        <div className={`flex-1 h-9 rounded-lg border border-[#1C1813]/15 bg-white px-3 flex items-center ${MUTED}`}>Scan barcode or search tag no.</div>
        <div className="h-9 px-3 rounded-lg border border-[#1C1813]/15 bg-white flex items-center text-[#1C1813]">Pune showroom ▾</div>
      </div>
      <Tabs items={['All items', 'Gold', 'Diamond', 'Silver', 'Platinum']} />
      <table className="w-full tabular-nums">
        <thead>
          <tr className={`${MUTED} text-left text-[12px]`}>
            <th className="font-normal pb-2 pl-2.5">Tag no.</th>
            <th className="font-normal pb-2">Item</th>
            <th className="font-normal pb-2">Purity</th>
            <th className="font-normal pb-2 text-right">Net wt (g)</th>
            <th className="font-normal pb-2 pr-2.5 text-right">HUID</th>
          </tr>
        </thead>
        <tbody className={INK}>
          {rows.map((r, i) => (
            <tr key={r[0]} className={i === 0 ? ROW_SEL : ROW} style={i === 0 ? SEL_STYLE : undefined}>
              <td className={`py-1.5 pl-2.5 ${MUTED}`}>{r[0]}</td>
              <td className="py-1.5"><span className="flex items-center gap-2"><Thumb kind={r[5] as number} />{r[1]}</span></td>
              <td className="py-2.5">{r[2]}</td>
              <td className="py-2.5 text-right">{r[3]}</td>
              <td className="py-2.5 pr-2.5 text-right font-mono text-[12px]">{r[4]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={`mt-auto pt-3 border-t border-[#1C1813]/10 flex justify-between ${MUTED}`}>
        <span>570 pieces</span>
        <span className="tabular-nums">Gold net weight <span className={`${INK} font-medium`}>8,412.330 g</span></span>
      </div>
    </AppWindow>
  );
};

export const BillingDeskVisual = () => {
  const items = [
    ['Gold choker set', '22K · 35.200 g · MC 12%', '4,38,900', 1],
    ['Diamond studs', '18K · 2.140 g · 0.42 ct', '68,500', 3],
  ];
  const totals = [
    ['Subtotal', '5,07,400'],
    ['Discount', '−5,000'],
    ['CGST 1.5%', '7,536'],
    ['SGST 1.5%', '7,536'],
  ];
  return (
    <AppWindow screen="New bill">
      <div className="flex justify-between items-start pb-4 mb-4 border-b border-[#1C1813]/10">
        <div>
          <div className={`${MUTED} text-[12px] mb-1`}>Customer</div>
          <div className={`${INK} font-medium text-[15px]`}>Anjali Sharma</div>
          <div className={`${MUTED} text-[12px] mt-0.5 tabular-nums`}>+91 98XXX XX655 · PAN on file</div>
        </div>
        <div className={`${MUTED} text-[12px] text-right`}>
          <div>Payment</div>
          <div className={`${INK} mt-1`}>UPI + Card</div>
        </div>
      </div>
      <table className="w-full tabular-nums">
        <thead>
          <tr className={`${MUTED} text-left text-[12px]`}>
            <th className="font-normal pb-2 pl-2.5">Item</th>
            <th className="font-normal pb-2 pr-2.5 text-right">Amount (₹)</th>
          </tr>
        </thead>
        <tbody>
          {items.map(([name, meta, amt, kind], i) => (
            <tr key={name} className={i === 0 ? ROW_SEL : ROW} style={i === 0 ? SEL_STYLE : undefined}>
              <td className="py-3 pl-2.5">
                <div className="flex items-center gap-3">
                  <Thumb kind={kind as number} size={40} />
                  <div>
                    <div className={INK}>{name}</div>
                    <div className={`${MUTED} text-[12px] mt-0.5`}>{meta}</div>
                  </div>
                </div>
              </td>
              <td className={`py-3 pr-2.5 text-right ${INK}`}>{amt}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="ml-auto w-[260px] mt-4 space-y-2 tabular-nums">
        {totals.map(([k, v]) => (
          <div key={k} className="flex justify-between">
            <span className={MUTED}>{k}</span>
            <span className={INK}>{v}</span>
          </div>
        ))}
        <div className="flex justify-between items-baseline pt-3 border-t border-[#1C1813]/15">
          <span className={`${INK} font-medium`}>Total</span>
          <span className={`${INK} text-[22px] font-semibold`}>₹5,17,472</span>
        </div>
      </div>
      <div className="mt-auto flex gap-2 pt-4">
        <div className="flex-1 h-10 rounded-lg bg-[#80601F] text-[#FFFEFA] font-medium flex items-center justify-center">Save &amp; print</div>
        <div className={`h-10 px-4 rounded-lg border border-[#1C1813]/15 bg-white ${INK} flex items-center`}>E-invoice</div>
        <div className={`h-10 px-4 rounded-lg border border-[#1C1813]/15 bg-white ${INK} flex items-center`}>PDF</div>
      </div>
    </AppWindow>
  );
};

export const B2BEcommerceStoreVisual = () => {
  const products = [
    ['Temple necklace', '22K · 48.2 g'],
    ['Kundan choker', '22K · 39.6 g'],
    ['Bangles, pair', '22K · 32.6 g'],
    ['Diamond studs', '18K · 2.1 g'],
    ['Rope chain', '22K · 20.0 g'],
    ['Ladies ring', '22K · 4.9 g'],
  ];
  return (
    <AppWindow screen="Wholesale catalogue">
      <Tabs items={['All', 'Necklaces', 'Bangles', 'Rings', 'Diamond']} />
      <div className="grid grid-cols-3 gap-3">
        {products.map(([name, meta], i) => (
          <div key={name}>
            <div className={`h-[92px] rounded-lg mb-2 p-2 ${i === 1 ? 'bg-[#FAF1DC] border-2 border-[#B8913F]' : 'bg-white border border-[#1C1813]/10'}`}><Jewel kind={i} /></div>
            <div className={`${INK} text-[12px] leading-tight`}>{name}</div>
            <div className="flex items-center justify-between mt-1">
              <span className={`${MUTED} text-[11px] tabular-nums`}>{meta}</span>
              <span className="text-[11px] text-[#80601F] font-medium">{i === 1 ? 'Added ✓' : 'Add'}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto pt-3 border-t border-[#1C1813]/10 flex items-center justify-between">
        <span className={`${MUTED} text-[12px] tabular-nums`}>5 items · 147.3 g</span>
        <div className="h-9 px-4 rounded-lg bg-[#80601F] text-[#FFFEFA] font-medium flex items-center">Place order</div>
      </div>
    </AppWindow>
  );
};

export const KarigarVisual = () => {
  const rows = [
    ['18 Dec', 'IS-0231', 'Issue', '22K gold', '85.000'],
    ['16 Dec', 'RC-0198', 'Receipt', '5 necklaces', '78.420'],
    ['12 Dec', 'IS-0226', 'Issue', '22K gold', '60.000'],
    ['09 Dec', 'RC-0194', 'Receipt', '12 rings', '58.910'],
    ['05 Dec', 'IS-0219', 'Issue', '22K gold', '40.000'],
  ];
  return (
    <AppWindow screen="Karigar ledger">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className={`${INK} font-medium text-[15px]`}>Ramesh Soni</div>
          <div className={`${MUTED} text-[12px] mt-0.5`}>Soni Jewellery Works · Jaipur <Chip tone="green">KYC done</Chip></div>
        </div>
        <div className={`h-8 px-3 rounded-lg border border-[#1C1813]/15 bg-white ${INK} flex items-center text-[12px]`}>New challan</div>
      </div>
      <div className="grid grid-cols-3 border border-[#1C1813]/10 rounded-lg mb-4 tabular-nums">
        {[['Gold issued', '450.000 g'], ['Received', '431.200 g'], ['Balance with karigar', '18.800 g']].map(([k, v], i) => (
          <div key={k} className={`p-3 ${i ? 'border-l border-[#1C1813]/10' : ''}`}>
            <div className={`${MUTED} text-[11px]`}>{k}</div>
            <div className={`${i === 2 ? 'text-[#80601F]' : INK} font-medium text-[15px] mt-1`}>{v}</div>
          </div>
        ))}
      </div>
      <div className="mb-4">
        <div className="h-2 rounded-full bg-[#1C1813]/[0.06] overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-[#A8822F] to-[#E6C273]" style={{ width: '95.8%' }} /></div>
        <div className={`${MUTED} text-[11px] mt-1.5 tabular-nums`}>95.8% of issued gold returned</div>
      </div>
      <table className="w-full tabular-nums">
        <thead>
          <tr className={`${MUTED} text-left text-[12px]`}>
            <th className="font-normal pb-2 pl-2.5">Date</th>
            <th className="font-normal pb-2">Challan</th>
            <th className="font-normal pb-2">Details</th>
            <th className="font-normal pb-2 pr-2.5 text-right">Weight (g)</th>
          </tr>
        </thead>
        <tbody className={INK}>
          {rows.map((r, i) => (
            <tr key={r[1]} className={i === 1 ? ROW_SEL : ROW} style={i === 1 ? SEL_STYLE : undefined}>
              <td className={`py-2.5 pl-2.5 ${MUTED}`}>{r[0]}</td>
              <td className="py-2.5">{r[1]}</td>
              <td className="py-2.5"><Chip tone={r[2] === 'Issue' ? 'amber' : 'green'}>{r[2]}</Chip> <span className="ml-1">{r[3]}</span></td>
              <td className="py-2.5 pr-2.5 text-right">{r[4]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={`mt-auto pt-3 border-t border-[#1C1813]/10 flex justify-between ${MUTED}`}>
        <span>Labour bill, Dec</span>
        <span className="tabular-nums flex items-center gap-2"><span className={INK}>₹28,500</span><Chip tone="green">Paid</Chip></span>
      </div>
    </AppWindow>
  );
};
