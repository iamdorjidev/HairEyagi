import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export default function TiltCard({ children, className = '', image, imageAlt = '' }) {
  const ref = useRef(null);
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 });
  const borderGlow = useMotionTemplate`radial-gradient(220px circle at ${glow.x}% ${glow.y}%, rgba(226,193,134,0.55), transparent 70%)`;

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 14);
    rotateX.set((0.5 - py) * 14);
    setGlow({ x: px * 100, y: py * 100 });
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      whileHover={{ scale: 1.02, y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-noir-800/60 p-8 ${className}`}
    >
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt}
            className="absolute inset-0 h-full w-full object-cover opacity-25 transition-opacity duration-500 group-hover:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-noir-900 via-noir-900/85 to-noir-900/40" />
        </>
      )}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: borderGlow, padding: 1 }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
