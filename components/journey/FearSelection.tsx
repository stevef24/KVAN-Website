'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface FearSelectionProps {
  dream: string;
  onSelect: (fear: string) => void;
  onHoverFear?: (fear: string | null) => void;
  lang: 'en' | 'fa';
}

const FEARS = {
  en: [
    {
      id: 'doubter',
      title: 'The Self-Doubter',
      description: "You're not ready. You'll fail.",
    },
    {
      id: 'procrastinator',
      title: 'The Procrastinator',
      description: 'Not now. Tomorrow. Later.',
    },
    {
      id: 'critic',
      title: 'The Inner Critic',
      description: 'Who do you think you are?',
    },
  ],
  fa: [
    {
      id: 'doubter',
      title: 'شکاک درون',
      description: 'تو آماده نیستی. شکست می‌خوری.',
    },
    {
      id: 'procrastinator',
      title: 'اهمال‌کار',
      description: 'الان نه. فردا. بعداً.',
    },
    {
      id: 'critic',
      title: 'منتقد درون',
      description: 'تو فکر می‌کنی کی هستی؟',
    },
  ],
};

export const FearSelection: React.FC<FearSelectionProps> = ({ dream, onSelect, onHoverFear, lang }) => {
  const fears = FEARS[lang];
  const cardAlign = lang === 'fa' ? 'text-right' : 'text-left';

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-6 pointer-events-auto z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-center w-full max-w-3xl">
        {/* Stage Label */}
        <motion.span
          className="text-caption font-mono uppercase tracking-[0.25em] text-foreground-subtle mb-10 md:mb-12 block"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {lang === 'en' ? '02 — FEAR' : 'پرده دوم — ترس'}
        </motion.span>

        {/* Title */}
        <motion.h2
          className="text-[clamp(2.25rem,6vw,4rem)] font-display font-bold uppercase text-foreground mb-4 leading-[0.95] tracking-[-0.02em]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? 'THE VALLEY' : 'دره ترس‌ها'}
        </motion.h2>

        {/* Personalized Subtitle */}
        <motion.p
          className="text-body font-serif italic text-foreground-muted mb-10 md:mb-12 leading-relaxed max-w-xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {lang === 'en'
            ? `As you move toward your dream, the mist rises. What voice speaks loudest?`
            : `همانطور که به سمت رویای خود قدم برمی‌دارید، مه بالا می‌آید.`
          }
        </motion.p>

        {/* Fear Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {fears.map((fear, i) => (
            <motion.button
              key={fear.id}
              onClick={() => onSelect(fear.id)}
              onMouseEnter={() => onHoverFear?.(fear.id)}
              onMouseLeave={() => onHoverFear?.(null)}
              onFocus={() => onHoverFear?.(fear.id)}
              onBlur={() => onHoverFear?.(null)}
              className={`group relative p-6 md:p-8 border border-border ${cardAlign} transition-all duration-300 hover:border-border-strong hover:bg-surface focus:outline-none focus:ring-1 focus:ring-accent/30 cursor-pointer`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
            >
              {/* Top line accent */}
              <motion.div
                className="absolute top-0 left-0 h-px bg-[var(--journey-progress)] origin-left"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Barrier Number */}
              <span className="text-micro font-mono text-foreground-subtle mb-4 block tracking-[0.15em]">
                0{i + 1}
              </span>

              {/* Title */}
              <h3 className="text-caption font-mono uppercase tracking-[0.1em] text-foreground-muted mb-3 group-hover:text-foreground transition-colors duration-300">
                {fear.title}
              </h3>

              {/* Description */}
              <p className="text-body font-serif italic text-foreground-subtle group-hover:text-foreground-muted transition-colors duration-300">
                "{fear.description}"
              </p>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
