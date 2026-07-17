import { motion } from 'framer-motion';
import { Palette, Scissors, Gem } from 'lucide-react';
import TiltCard from './TiltCard';
import colourImg from '../assets/color-auburn-red.webp';
import stylingImg from '../assets/style-braids-cornrow.webp';
import luxuryImg from '../assets/interior-reception-desk.webp';

const PROPS = [
  {
    icon: Palette,
    title: 'Master Colourists',
    description:
      'From vivid fashion tones to full colour correction, every formula is hand-mixed to complement your skin tone and lifestyle.',
    image: colourImg,
  },
  {
    icon: Scissors,
    title: 'Precision Styling',
    description:
      'Cuts, braids, and blowouts tailored to your hair’s natural texture, engineered to look sharp between visits.',
    image: stylingImg,
  },
  {
    icon: Gem,
    title: 'Luxury Experience',
    description:
      'A calm, private studio in Rosedale with premium products, unhurried appointments, and honest advice.',
    image: luxuryImg,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function ValueProps() {
  return (
    <section id="services" className="relative bg-noir-950 py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400/80">
            The Yolo Hair Difference
          </p>
          <h2 className="font-display text-4xl text-ivory-100 sm:text-5xl">
            Craft, care, and <span className="text-gradient-gold italic">consistency</span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-6 md:grid-cols-3"
        >
          {PROPS.map(({ icon: Icon, title, description, image }) => (
            <motion.div key={title} variants={cardVariants}>
              <TiltCard className="h-full min-h-[19rem]" image={image} imageAlt={title}>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold-500/30 bg-gold-500/10 backdrop-blur-sm">
                  <Icon className="h-5.5 w-5.5 text-gold-300" strokeWidth={1.5} />
                </div>
                <h3 className="mb-3 font-display text-2xl text-ivory-100">{title}</h3>
                <p className="text-sm leading-relaxed text-ivory-300/75">{description}</p>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
