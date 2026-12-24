import Link from 'next/link';
import ScreenFan from './ScreenFan';

/** /erp hero: dmdgold.com's headline and buttons, with a fan of ERP screens below. */
export default function Hero() {
  return (
    <section className="relative flex flex-col w-full h-[calc(100svh-7.25rem)] min-h-[560px] md:h-[calc(100svh-8.5rem)] md:min-h-[600px] overflow-hidden">
      <div className="relative z-10 flex flex-col items-center pt-10 md:pt-14 lg:[@media(max-height:800px)]:pt-10 px-5">
        <div className="text-center space-y-4 md:space-y-5">
          <p className="erp-rise text-[#80601F] text-[10px] md:text-sm font-bold tracking-[0.3em] uppercase" style={{ animationDelay: '50ms' }}>
            Built by a Jeweller, for Jewellers
          </p>

          <h1 className="erp-rise text-[#1C1813] text-[1.75rem] sm:text-4xl md:text-5xl lg:text-[3.6rem] lg:[@media(max-height:800px)]:text-[3rem] font-serif leading-[1.15]" style={{ animationDelay: '150ms' }}>
            Managing Your <span className="text-[#80601F]">Jewellery Business</span> <br className="hidden md:block" /> Just Got Simpler.
          </h1>

          <p className="erp-rise text-[#665E52] text-sm md:text-base max-w-2xl mx-auto leading-relaxed px-2" style={{ animationDelay: '250ms' }}>
            From tracking gold grams to instant E-invoices and GST bills — billing, stock, karigars and wholesale orders in one software.
          </p>

          <div className="erp-rise flex flex-nowrap justify-center gap-2 sm:gap-3 pt-2" style={{ animationDelay: '350ms' }}>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#80601F] px-4 sm:px-6 py-3 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#FFFDF8] hover:bg-[#5F461B] transition-colors">
              Book a Free Demo <span aria-hidden="true">→</span>
            </Link>
            <Link href="/erp/pricing" className="inline-flex items-center rounded-full border border-[#1C1813]/25 px-4 sm:px-6 py-3 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#1C1813] hover:border-[#80601F] hover:text-[#80601F] transition-colors">
              From ₹6,000/year
            </Link>
          </div>
        </div>
      </div>

      <div className="relative flex flex-col flex-1 mt-8 md:mt-10">
        <ScreenFan />
      </div>
    </section>
  );
}
