import { motion } from 'framer-motion';
import nailsImg from '../assets/nails-art.webp';
import lashImg1 from '../assets/lash-perm-1.webp';
import lashImg2 from '../assets/lash-perm-2.webp';

const items = [
  {
    img: nailsImg,
    title: 'Nail Art',
    caption: 'Gel extensions & hand-painted detail.',
  },
  {
    img: lashImg1,
    title: 'Lash Lift & Perm',
    caption: 'Soft, curled lashes that last for weeks.',
  },
  {
    img: lashImg2,
    title: 'Lash Perming',
    caption: 'Precision tools for a natural, wide-eyed lift.',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function BeyondTheChair() {
  return (
    <section className="relative bg-noir-900/60 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400/80">
            Beyond the Chair
          </p>
          <h2 className="font-display text-4xl text-ivory-100 sm:text-5xl">
            Nails &amp; lashes, <span className="text-gradient-gold italic">too</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {items.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="group relative overflow-hidden rounded-3xl border border-white/10"
            >
              <img
                src={item.img}
                alt={item.title}
                className="h-72 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir-950/90 via-noir-950/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-xl text-ivory-100">{item.title}</h3>
                <p className="mt-1 text-sm text-ivory-300/75">{item.caption}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
