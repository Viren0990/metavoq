'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';
import { B2BEcommerceStoreVisual, BillingDeskVisual, InventoryVisual, KarigarVisual } from './ErpVisuals';

type Card = { View: ComponentType; x: number; y: number; rot: number; scale: number; z: number };
type Stage = { w: number; h: number; cards: Card[] };

// Positions on a reference stage; x is the card's centre. Each card is a 560×600 mock-up.
const ERP_WIDE: Stage = {
  w: 1440, h: 440,
  cards: [
    { View: InventoryVisual, x: 232, y: 64, rot: -8, scale: 0.61, z: 1 },
    { View: BillingDeskVisual, x: 570, y: 0, rot: -2.5, scale: 0.68, z: 3 },
    { View: KarigarVisual, x: 924, y: 14, rot: 3, scale: 0.65, z: 2 },
    { View: B2BEcommerceStoreVisual, x: 1232, y: 70, rot: 8, scale: 0.61, z: 1 },
  ],
};
const ERP_NARROW: Stage = {
  w: 760, h: 440,
  cards: [
    { View: InventoryVisual, x: 170, y: 50, rot: -8, scale: 0.6, z: 1 },
    { View: BillingDeskVisual, x: 380, y: 0, rot: 0, scale: 0.72, z: 3 },
    { View: KarigarVisual, x: 590, y: 50, rot: 8, scale: 0.6, z: 1 },
  ],
};

// Phones: a miniature of the wide fan, all four screens packed closer together.
const ERP_PHONE: Stage = {
  w: 520, h: 340,
  cards: [
    { View: InventoryVisual, x: 118, y: 44, rot: -9, scale: 0.42, z: 1 },
    { View: BillingDeskVisual, x: 250, y: 0, rot: -3, scale: 0.5, z: 3 },
    { View: KarigarVisual, x: 372, y: 14, rot: 4, scale: 0.46, z: 2 },
    { View: B2BEcommerceStoreVisual, x: 462, y: 50, rot: 9, scale: 0.42, z: 1 },
  ],
};

const LAYOUTS = { erp: [ERP_WIDE, ERP_NARROW, ERP_PHONE] } as const;

/** A hand of ERP screens fanned out under the /erp headline. Decorative: hidden from assistive tech. */
export default function ScreenFan({ layout = 'erp', fade = '#FDFAF3' }: { layout?: keyof typeof LAYOUTS; fade?: string }) {
  const [WIDE, NARROW, PHONE] = LAYOUTS[layout];
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ scale: number; mode: 'wide' | 'narrow' | 'phone' } | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width < 520) {
        // On phones the hero fills the screen: grow the fan into the height left under the
        // headline, letting the outer screens run off the edges a little.
        setFit({ mode: 'phone', scale: Math.min((width / PHONE.w) * 1.35, Math.max(height, 200) / (PHONE.h * 0.95)) });
        return;
      }
      const wide = width >= 700;
      const stage = wide ? WIDE : NARROW;
      // The bottom edge of the cards may run a little under the fade.
      setFit({ mode: wide ? 'wide' : 'narrow', scale: Math.min(1.15, width / stage.w, Math.max(height, 220) / (stage.h * 0.87)) });
    });
    ro.observe(el);
    // Fan the cards out once the first layout is in place.
    const t = setTimeout(() => setOpen(true), 120);
    return () => { ro.disconnect(); clearTimeout(t); };
  }, [WIDE, NARROW, PHONE]);

  const stage = fit?.mode === 'phone' ? PHONE : fit?.mode === 'narrow' ? NARROW : WIDE;
  return (
    <div ref={ref} aria-hidden="true" className="relative w-full flex-1 min-h-[240px] md:min-h-[270px] overflow-hidden" style={fit?.mode === 'phone' ? { minHeight: 200 } : undefined}>
      {fit && (
        <div
          className="absolute left-1/2 top-0"
          style={{ width: stage.w, height: stage.h, transform: `translateX(-50%) scale(${fit.scale})`, transformOrigin: 'top center' }}
        >
          {stage.cards.map(({ View, x, y, rot, scale, z }, i) => (
            <div
              key={i}
              className="erp-fan-card absolute top-0 w-[560px] h-[600px] origin-top"
              style={{
                left: x - 280,
                zIndex: z,
                transform: open
                  ? `translateY(${y}px) rotate(${rot}deg) scale(${scale})`
                  : `translate(${(stage.w / 2 - x) * 0.9}px, ${y + 120}px) rotate(0deg) scale(${scale * 0.92})`,
                opacity: open ? 1 : 0,
                transitionDelay: `${i * 70}ms`,
              }}
            >
              <View />
            </div>
          ))}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-10" style={{ background: `linear-gradient(to top, ${fade}, transparent)` }} />
    </div>
  );
}
