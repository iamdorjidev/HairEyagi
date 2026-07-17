import { motion } from 'framer-motion';
import { MapPin, Star } from 'lucide-react';
import wideStudioImg from '../assets/interior-wide-studio.webp';
import mirrorImg from '../assets/mirror-selfie-curlers.webp';
import shelfImg from '../assets/shelf-accessories.webp';

const items = [
  {
    img: wideStudioImg,
    title: 'Our Studio',
    caption: 'Bright, modern styling stations in the heart of Rosedale.',
    span: 'md:col-span-7',
    delay: 0,
  },
  {
    img: mirrorImg,
    title: 'In the Chair',
    caption: 'Every visit is a little ritual — mirror-side and unhurried.',
    span: 'md:col-span-5',
    delay: 0.15,
  },
  {
    img: shelfImg,
    title: 'Curated Products',
    caption: 'Premium accessories and finishing touches, hand-picked.',
    span: 'md:col-span-5',
    delay: 0.3,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 60, scale: 0.96 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export default function Showcase() {
  return (
    <section id="gallery" className="relative bg-noir-900/60 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400/80">
            Step Inside
          </p>
          <h2 className="font-display text-4xl text-ivory-100 sm:text-5xl">
            The craft behind <span className="text-gradient-gold italic">Rosedale&rsquo;s</span> favourite salon
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-12">
          {items.map((item) => (
            <motion.div
              key={item.title}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 ${item.span}`}
              custom={item.delay}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-80 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir-950/90 via-noir-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl text-ivory-100">{item.title}</h3>
                <p className="mt-1 text-sm text-ivory-300/75">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mt-6 flex flex-col items-center justify-between gap-6 rounded-3xl border border-gold-500/20 bg-gradient-to-r from-gold-500/10 via-noir-800/60 to-noir-800/60 p-8 sm:flex-row"
        >
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-0.5 text-gold-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" strokeWidth={0} />
              ))}
            </span>
            <div className="text-left">
              <p className="font-display text-2xl text-ivory-100">4.8 out of 5</p>
              <p className="text-sm text-ivory-300/70">170 Google reviews &middot; Hairdresser in Auckland</p>
            </div>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Yolo+Hair+Salon+15%2F94+Rosedale+Road+Rosedale+Auckland+0632"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-gold-400/50 px-6 py-3 text-sm font-medium text-ivory-100 transition-colors hover:border-gold-400 hover:text-gold-200"
          >
            <MapPin className="h-4 w-4" strokeWidth={1.5} />
            15/94 Rosedale Road, Rosedale &middot; Get Directions
          </a>
        </motion.div>
      </div>
    </section>
  );
}
