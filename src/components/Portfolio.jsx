import { motion } from 'framer-motion';
import blondeImg from '../assets/style-blonde-wavy-window.webp';
import straightImg from '../assets/color-light-brown-straight.webp';
import profileImg from '../assets/style-side-profile-wavy.webp';
import mirrorImg from '../assets/style-dark-wavy-mirror.webp';

const items = [
  {
    img: blondeImg,
    title: 'Sun-Kissed Waves',
    caption: 'Balayage & curl finishing',
    className: 'md:col-span-1 md:row-span-2',
    delay: 0,
  },
  {
    img: mirrorImg,
    title: 'Espresso Gloss',
    caption: 'Rich brunette gloss treatment',
    className: 'md:col-span-2 md:row-span-1',
    delay: 0.1,
  },
  {
    img: straightImg,
    title: 'Silk Press',
    caption: 'Sleek, glass-flat finish',
    className: 'md:col-span-1 md:row-span-1',
    delay: 0.2,
  },
  {
    img: profileImg,
    title: 'Face-Framing Layers',
    caption: 'Movement-cut layers',
    className: 'md:col-span-1 md:row-span-1',
    delay: 0.3,
  },
];

const reveal = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export default function Portfolio() {
  return (
    <section className="relative bg-noir-950 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400/80">
            Recent Work
          </p>
          <h2 className="font-display text-4xl text-ivory-100 sm:text-5xl">
            Transformations we&rsquo;re <span className="text-gradient-gold italic">proud of</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 md:auto-rows-[220px]">
          {items.map((item) => (
            <motion.div
              key={item.title}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 ${item.className}`}
              custom={item.delay}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir-950/95 via-noir-950/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl text-ivory-100">{item.title}</h3>
                <p className="mt-1 text-sm text-ivory-300/75">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
