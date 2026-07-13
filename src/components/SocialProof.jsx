import { Sparkles } from 'lucide-react';

const SIGNATURE_SERVICES = [
  'Balayage',
  'Global Colour',
  'Colour Correction',
  'Precision Cutting',
  'Keratin Smoothing',
  'Bridal Styling',
  'Deep Conditioning',
  'Blow-Dry Styling',
];

function TickerRow() {
  return (
    <div className="flex shrink-0 items-center">
      {SIGNATURE_SERVICES.map((service) => (
        <div key={service} className="flex items-center gap-3 px-8">
          <Sparkles className="h-4 w-4 text-gold-500/70" strokeWidth={1.5} />
          <span className="font-display text-2xl italic text-ivory-200/70 whitespace-nowrap">
            {service}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function SocialProof() {
  return (
    <section className="relative border-y border-white/5 bg-noir-900/60 py-10">
      <div className="mx-auto mb-6 max-w-3xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400/80">
          Signature Services &middot; Trusted since day one in Sunnynook
        </p>
      </div>
      <div className="mask-fade-x overflow-hidden">
        <div className="flex w-max animate-marquee">
          <TickerRow />
          <TickerRow />
        </div>
      </div>
    </section>
  );
}
