import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import FloatingField from './FloatingField';
import MagneticButton from './MagneticButton';

const HOURS = [
  ['Monday', '9:30 am – 6 pm'],
  ['Tuesday', '9:30 am – 6 pm'],
  ['Wednesday', '9:30 am – 6 pm'],
  ['Thursday', '9:30 am – 6 pm'],
  ['Friday', '9:30 am – 6 pm'],
  ['Saturday', '9:30 am – 6 pm'],
  ['Sunday', 'Closed'],
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const today = new Date().toLocaleDateString('en-NZ', { weekday: 'long' });

  return (
    <section id="contact" className="relative bg-noir-950 py-28">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-gold-500/10 blur-[140px]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-gold-400/80">
            Reserve Your Chair
          </p>
          <h2 className="font-display text-4xl text-ivory-100 sm:text-5xl">
            Let&rsquo;s book your <span className="text-gradient-gold italic">next look</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-5">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-noir-800/60 p-8">
              <div className="space-y-7">
                <div className="flex gap-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" strokeWidth={1.5} />
                  <div>
                    <p className="text-sm font-semibold text-ivory-100">Visit the studio</p>
                    <p className="mt-1 text-sm text-ivory-300/70">
                      120 Sunnynook Road, Sunnynook,
                      <br />
                      Auckland 0620
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" strokeWidth={1.5} />
                  <div>
                    <p className="text-sm font-semibold text-ivory-100">Call to book</p>
                    <a
                      href="tel:094104500"
                      className="mt-1 inline-block text-sm text-ivory-300/70 transition-colors hover:text-gold-300"
                    >
                      09 410 4500
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-400" strokeWidth={1.5} />
                  <div className="w-full">
                    <p className="text-sm font-semibold text-ivory-100">Opening hours</p>
                    <ul className="mt-2 space-y-1">
                      {HOURS.map(([day, time]) => (
                        <li
                          key={day}
                          className={`flex justify-between text-xs ${
                            day === today ? 'text-gold-300' : 'text-ivory-300/60'
                          }`}
                        >
                          <span>{day}</span>
                          <span>{time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            custom={0.15}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-3"
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-noir-800/60 p-8 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full min-h-[22rem] flex-col items-center justify-center text-center"
                >
                  <CheckCircle2 className="mb-4 h-12 w-12 text-gold-400" strokeWidth={1.2} />
                  <h3 className="font-display text-2xl text-ivory-100">Request received</h3>
                  <p className="mt-2 max-w-xs text-sm text-ivory-300/70">
                    Thank you — our team will call you shortly to confirm your appointment time.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FloatingField label="Full name" name="name" />
                    <FloatingField label="Phone number" name="phone" type="tel" />
                  </div>
                  <FloatingField label="Email address" name="email" type="email" />
                  <FloatingField label="Tell us what you'd like done" name="message" textarea required={false} />

                  <MagneticButton
                    as="button"
                    type="submit"
                    strength={0.2}
                    className="w-full rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-noir-950 shadow-[0_10px_40px_-10px_rgba(205,160,94,0.6)] sm:w-auto sm:px-10"
                  >
                    Request Appointment
                  </MagneticButton>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
