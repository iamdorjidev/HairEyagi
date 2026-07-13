import { Scissors, Phone, MapPin, Star } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-noir-950 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="max-w-xs">
            <div className="flex items-center justify-center gap-2.5 md:justify-start">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/40 bg-gradient-to-br from-gold-400/20 to-transparent">
                <Scissors className="h-4 w-4 text-gold-300" strokeWidth={1.5} />
              </span>
              <span className="font-display text-xl text-ivory-100">
                Hair <span className="text-gradient-gold italic">Eyagi</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ivory-300/60">
              Colour, cutting, and styling for Sunnynook &amp; the North Shore.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 text-sm text-ivory-300/70 md:items-start">
            <a href="tel:094104500" className="flex items-center gap-2 transition-colors hover:text-gold-300">
              <Phone className="h-4 w-4" strokeWidth={1.5} /> 09 410 4500
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Hair+Eyagi+Salon+120+Sunnynook+Road+Sunnynook+Auckland+0620"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-gold-300"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.5} /> 120 Sunnynook Road, Auckland 0620
            </a>
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-gold-400 text-gold-400" strokeWidth={0} /> 4.3 &middot; 151 Google reviews
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-ivory-300/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Hair Eyagi Salon. All rights reserved.</p>
          <p>Sunnynook, Auckland, New Zealand</p>
        </div>
      </div>
    </footer>
  );
}
