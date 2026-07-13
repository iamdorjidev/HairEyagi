import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingField({ label, type = 'text', name, textarea = false, required = true }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');
  const floated = focused || value.length > 0;
  const Tag = textarea ? 'textarea' : 'input';

  return (
    <div className="relative">
      <Tag
        id={name}
        name={name}
        type={textarea ? undefined : type}
        required={required}
        rows={textarea ? 4 : undefined}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`peer w-full resize-none rounded-xl border bg-white/[0.03] px-4 pb-2.5 pt-6 text-sm text-ivory-100 outline-none transition-colors duration-300 ${
          focused ? 'border-gold-400/70' : 'border-white/10'
        }`}
      />
      <motion.label
        htmlFor={name}
        className="pointer-events-none absolute left-4 origin-left text-ivory-300/60"
        animate={{
          top: floated ? '0.55rem' : '50%',
          y: floated ? '0%' : '-50%',
          scale: floated ? 0.78 : 1,
          color: focused ? '#e2c186' : 'rgba(217,208,191,0.6)',
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {label}
      </motion.label>
      <motion.span
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-gold-400 to-gold-600"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
      />
    </div>
  );
}
