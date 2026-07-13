import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import loungeImg from '../assets/interior-lounge-1.webp';
import stationImg from '../assets/interior-station.webp';
import resultImg from '../assets/client-result-hair.webp';

const items = [
  {
    img: loungeImg,
    title: 'Relax in the Lounge',
    caption: 'A calm waiting space designed for unwinding before your appointment.',
    span: 'md:col-span-7',
    delay: 0,
  },
  {
    img: stationImg,
    title: 'Our Styling Studio',
    caption: 'Fully equipped stations for colour, cuts, and finishing.',
    span: 'md:col-span-5',
    delay: 0.15,
  },
  {
    img: resultImg,
    title: 'Silky, Healthy Results',
    caption: 'Real client results — smooth, glossy, salon-fresh hair.',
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
            Our studio in <span className="text-gradient-gold italic">Sunnynook</span>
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

        <motion.a
          href="https://www.google.com/maps/search/?api=1&query=Hair+Eyagi+Salon+120+Sunnynook+Road+Sunnynook+Auckland+0620"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mx-auto mt-10 flex w-fit items-center gap-2 text-sm font-medium text-ivory-300/80 transition-colors hover:text-gold-300"
        >
          <MapPin className="h-4 w-4" strokeWidth={1.5} />
          120 Sunnynook Road, Sunnynook, Auckland 0620 &middot; Get Directions
        </motion.a>
      </div>
    </section>
  );
}
