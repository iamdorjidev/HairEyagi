import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Scissors } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const navVariants = {
  top: { paddingTop: '1.5rem', paddingBottom: '1.5rem' },
  scrolled: { paddingTop: '0.65rem', paddingBottom: '0.65rem' },
};

const mobileMenuVariants = {
  hidden: { opacity: 0, height: 0 },
  visible: {
    opacity: 1,
    height: 'auto',
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { opacity: 0, height: 0, transition: { duration: 0.25, ease: 'easeInOut' } },
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4"
      initial="top"
      animate={scrolled ? 'scrolled' : 'top'}
      variants={navVariants}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`w-full max-w-6xl rounded-2xl border transition-all duration-500 ${
          scrolled
            ? 'border-gold-500/20 bg-noir-950/80 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.6)]'
            : 'border-white/10 bg-noir-950/40 shadow-none'
        } backdrop-blur-xl`}
      >
        <div className="flex items-center justify-between px-5 py-3 md:px-8">
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-500/40 bg-gradient-to-br from-gold-400/20 to-transparent transition-transform duration-500 group-hover:rotate-[25deg]">
              <Scissors className="h-4 w-4 text-gold-300" strokeWidth={1.5} />
            </span>
            <span className="font-display text-xl tracking-wide text-ivory-100">
              Yolo <span className="text-gradient-gold italic">Hair</span>
            </span>
          </a>

          <nav className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-[13px] font-medium uppercase tracking-[0.15em] text-ivory-300/80 transition-colors hover:text-gold-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href="tel:0275688898"
              className="flex items-center gap-2 text-[13px] font-medium text-ivory-300/80 transition-colors hover:text-gold-300"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
              027 568 8898
            </a>
            <a
              href="#contact"
              className="rounded-full border border-gold-400/60 bg-gold-500/10 px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-gold-200 transition-all duration-300 hover:bg-gold-400 hover:text-noir-950"
            >
              Book Now
            </a>
          </div>

          <button
            className="flex h-9 w-9 items-center justify-center text-ivory-100 md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="overflow-hidden border-t border-white/10 md:hidden"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="flex flex-col gap-1 px-5 py-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-sm font-medium uppercase tracking-wide text-ivory-200 hover:bg-white/5"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 rounded-full bg-gold-400 px-5 py-2.5 text-center text-[13px] font-semibold uppercase tracking-[0.15em] text-noir-950"
                >
                  Book Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
