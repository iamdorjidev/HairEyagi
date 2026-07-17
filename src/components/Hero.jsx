import { motion } from 'framer-motion';
import { ArrowRight, Phone, Star } from 'lucide-react';
import MagneticButton from './MagneticButton';
import heroImage from '../assets/storefront-arch-sign.webp';

const HEADLINE_LINE_1 = 'Where Beautiful Hair';
const HEADLINE_LINE_2 = 'Becomes an Art Form';

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.15 },
  },
};

const letter = {
  hidden: { y: '110%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

function SplitLine({ text, className }) {
  return (
    <span className={`flex flex-wrap justify-center overflow-hidden ${className}`}>
      {text.split(' ').map((word, wi) => (
        <span key={wi} className="mr-[0.28em] overflow-hidden last:mr-0">
          <motion.span variants={container} className="inline-flex">
            {word.split('').map((char, ci) => (
              <motion.span key={ci} variants={letter} className="inline-block">
                {char}
              </motion.span>
            ))}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-noir-950 pt-32 pb-20"
    >
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="The illuminated arch entrance at Yolo Hair Salon, Rosedale"
          className="h-full w-full object-cover object-top opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-noir-950/60 via-noir-950/75 to-noir-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-noir-950 via-transparent to-noir-950" />
      </div>

      {/* Ambient glow pulse */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-500/20 blur-[140px]"
        animate={{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.15, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="mb-7 flex items-center gap-2 rounded-full border border-gold-500/30 bg-white/5 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="flex items-center gap-0.5 text-gold-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" strokeWidth={0} />
            ))}
          </span>
          <span className="text-xs font-medium tracking-wide text-ivory-200/90">
            4.8 rating &middot; 170 Google reviews &middot; Rosedale, Auckland
          </span>
        </motion.div>

        <h1 className="font-display text-5xl leading-[1.05] text-ivory-100 sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          <motion.span initial="hidden" animate="visible" variants={container}>
            <SplitLine text={HEADLINE_LINE_1} />
          </motion.span>
          <motion.span initial="hidden" animate="visible" variants={container} className="block">
            <SplitLine text={HEADLINE_LINE_2} className="text-gradient-gold italic animate-shimmer" />
          </motion.span>
        </h1>

        <motion.p
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0.5}
          className="mx-auto mt-7 max-w-xl text-balance text-base leading-relaxed text-ivory-300/80 sm:text-lg"
        >
          Expert colour, precision cutting, and bespoke styling in the heart of
          Rosedale &mdash; crafted by colourists who treat every head of hair
          like a masterpiece.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0.75}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton
            as="a"
            href="#contact"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-noir-950 shadow-[0_10px_40px_-10px_rgba(205,160,94,0.6)]"
          >
            Book Your Appointment
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </MagneticButton>

          <MagneticButton
            as="a"
            href="tel:0275688898"
            strength={0.25}
            className="inline-flex items-center gap-2.5 rounded-full border border-ivory-100/20 bg-white/5 px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-ivory-100 backdrop-blur-md transition-colors hover:border-gold-400/50 hover:text-gold-200"
          >
            <Phone className="h-4 w-4" strokeWidth={1.5} />
            027 568 8898
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        <motion.div
          className="h-10 w-6 rounded-full border border-ivory-100/25 p-1"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            className="h-1.5 w-1.5 rounded-full bg-gold-300"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
