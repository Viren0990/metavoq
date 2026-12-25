import Link from 'next/link';
import ScreenFan from './ScreenFan';
import PhoneMock from './PhoneMock';

/** /erp hero: dmdgold.com's headline and buttons. Larger screens get a fan of ERP screens below; phones get one phone-sized billing screen. */
export default function Hero() {
  return (
    <section className="relative flex flex-col w-full h-[calc(100svh-7.25rem)] min-h-[540px] md:h-[calc(100svh-6.9rem)] md:min-h-[460px] overflow-hidden">
      {/* Phones: gold glow and fine rings behind the phone */}
      <div aria-hidden="true" className="md:hidden pointer-events-none absolute left-1/2 bottom-[-180px] -translate-x-1/2 w-[640px] h-[640px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(214,179,115,.38) 0%, rgba(214,179,115,.12) 38%, transparent 62%)' }} />
      <div aria-hidden="true" className="md:hidden pointer-events-none absolute left-1/2 bottom-[-150px] -translate-x-1/2 w-[520px] h-[520px] rounded-full border border-[#D6B373]/40" />
      <div aria-hidden="true" className="md:hidden pointer-events-none absolute left-1/2 bottom-[-90px] -translate-x-1/2 w-[400px] h-[400px] rounded-full border border-[#D6B373]/30" />

      <div className="relative z-10 flex flex-col items-center pt-8 md:pt-14 md:[@media(max-height:800px)]:pt-7 px-5">
        <div className="text-center space-y-5 md:[@media(max-height:800px)]:space-y-4">
          <p className="erp-rise text-[#80601F] text-[10px] md:text-sm font-bold tracking-[0.3em] uppercase" style={{ animationDelay: '50ms' }}>
            Built by a Jeweller, for Jewellers
          </p>

          <h1 className="erp-rise text-[#1C1813] text-[clamp(1.85rem,8.3vw,2.4rem)] leading-[1.1] sm:text-4xl md:text-5xl lg:text-[3.6rem] lg:[@media(max-height:800px)]:text-[2.9rem] lg:[@media(max-height:680px)]:text-[2.6rem] font-[family-name:var(--font-hero)] font-normal tracking-[-0.01em] md:leading-[1.15]" style={{ animationDelay: '150ms' }}>
            {/* Phones: three lines (Making Your / Jewellery Business / Just Got Simpler.). Larger screens: two. */}
            Making Your <br className="md:hidden" /><span className="text-[#80601F]">Jewellery Business</span> <br /> Just Got Simpler.
          </h1>

          <p className="erp-rise text-[#665E52] text-base max-w-2xl mx-auto leading-relaxed px-2" style={{ animationDelay: '250ms' }}>
            <span className="md:hidden">Billing, stock, karigars and wholesale orders in one software.</span>
            <span className="hidden md:inline">From tracking gold grams to instant E-invoices and GST bills — billing, stock, karigars and wholesale orders in one software.</span>
          </p>

          {/* Phones: one full-width button with the price as a line under it. Larger screens: two buttons. */}
          <div className="erp-rise flex flex-col md:flex-row md:flex-nowrap items-center justify-center gap-4 md:gap-3 pt-2" style={{ animationDelay: '350ms' }}>
            <Link href="/contact" className="w-full max-w-sm md:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#80601F] px-6 py-3.5 md:py-3 text-xs font-bold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#5F461B] transition-colors">
              Book a Free Demo <span aria-hidden="true">→</span>
            </Link>
            <Link href="/erp/pricing" className="md:hidden text-sm text-[#665E52]">
              From ₹6,000/year · <span className="text-[#80601F] underline underline-offset-4">See pricing</span>
            </Link>
            <Link href="/erp/pricing" className="hidden md:inline-flex items-center rounded-full border border-[#1C1813]/25 px-4 sm:px-6 py-3 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#1C1813] hover:border-[#80601F] hover:text-[#80601F] transition-colors">
              From ₹6,000/year
            </Link>
          </div>
        </div>

      </div>

      {/* Phones: the billing screen rises from the bottom edge */}
      <div className="md:hidden relative z-10 flex-1 min-h-[220px] mt-8 overflow-hidden">
        <PhoneMock />
      </div>

      <div className="relative hidden md:flex flex-col flex-1 mt-10 md:[@media(max-height:800px)]:mt-6">
        <ScreenFan />
      </div>
    </section>
  );
}
