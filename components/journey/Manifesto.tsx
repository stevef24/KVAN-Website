'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ManifestoProps {
  dream: string;
  fear: string;
  onBookSession: () => void;
  onReturn: () => void;
  lang: 'en' | 'fa';
}

const FEAR_LABELS = {
  en: {
    doubter: 'self-doubt',
    procrastinator: 'procrastination',
    critic: 'inner criticism',
  },
  fa: {
    doubter: 'شک به خود',
    procrastinator: 'اهمال‌کاری',
    critic: 'انتقاد درونی',
  },
};

const PERSONAL_REFLECTIONS = {
  en: {
    doubter: "You don't need certainty. You need a step you can repeat.",
    procrastinator: "Time isn't the enemy. Avoidance is. Make it small enough to begin.",
    critic: "Let the critic speak, then choose the voice you lead with.",
  },
  fa: {
    doubter: 'تو به اطمینان نیاز نداری؛ به گامی نیاز داری که بتوانی تکرارش کنی.',
    procrastinator: 'زمان دشمن نیست؛ اجتناب دشمن است. آن را آن‌قدر کوچک کن که بتوانی شروع کنی.',
    critic: 'بگذار منتقد حرفش را بزند، بعد تو صدایی را انتخاب کن که با آن رهبری می‌کنی.',
  },
};

export const Manifesto: React.FC<ManifestoProps> = ({
  dream,
  fear,
  onBookSession,
  onReturn,
  lang,
}) => {
  const fearLabel = FEAR_LABELS[lang][fear as keyof typeof FEAR_LABELS['en']] || fear;
  const personalReflection =
    (PERSONAL_REFLECTIONS[lang] as Record<string, string>)[fear] ?? PERSONAL_REFLECTIONS[lang].doubter;

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-6 pointer-events-auto z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-center w-full max-w-xl">
        {/* Stage Label */}
        <motion.span
          className="text-caption font-mono uppercase tracking-[0.25em] text-foreground-subtle mb-10 md:mb-12 block"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {lang === 'en' ? '04 — FREEDOM' : 'پرده چهارم — آزادی'}
        </motion.span>

        {/* Title */}
        <motion.h2
          className="text-[clamp(2.75rem,8vw,5rem)] font-display font-bold uppercase text-foreground mb-6 leading-[0.9] tracking-[-0.02em]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? 'FREEDOM' : 'آزادی'}
        </motion.h2>

        {/* Personal Reflection */}
        <motion.div
          className="space-y-8 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <p className="text-[clamp(1.25rem,2.5vw,1.75rem)] font-serif italic text-foreground leading-relaxed max-w-lg mx-auto">
            {personalReflection}
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4">
            <div className="w-8 h-px bg-border" />
            <span className="text-micro font-mono uppercase tracking-[0.2em] text-foreground-subtle">
              {lang === 'en' ? 'Your Truth' : 'حقیقت شما'}
            </span>
            <div className="w-8 h-px bg-border" />
          </div>

          {/* Summary */}
          <div className="space-y-1 text-body text-foreground-muted">
            <p>
              {lang === 'en'
                ? `You dream of ${dream}.`
                : `شما رویای ${dream} را دارید.`
              }
            </p>
            <p>
              {lang === 'en'
                ? `You've named your ${fearLabel}.`
                : `شما ${fearLabel} خود را نام بردید.`
              }
            </p>
            <p className="text-foreground pt-2">
              {lang === 'en'
                ? 'Here you stand, above the noise.'
                : 'و اکنون اینجا ایستاده‌اید، بالاتر از هیاهو.'
              }
            </p>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {/* Primary CTA */}
          <motion.button
            onClick={onBookSession}
            className="group relative inline-flex items-center gap-3 px-8 py-4 border border-border-strong text-foreground font-mono text-caption uppercase tracking-[0.2em] transition-all duration-300 hover:border-foreground-muted hover:bg-surface focus:outline-none focus:ring-1 focus:ring-accent/30 cursor-pointer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
          >
            <span>{lang === 'en' ? 'Book Session' : 'رزرو جلسه'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>

          {/* Secondary CTA */}
          <button
            onClick={onReturn}
            className="px-8 py-4 text-foreground-subtle font-mono text-caption uppercase tracking-[0.2em] hover:text-foreground-muted transition-all duration-300 focus:outline-none cursor-pointer"
          >
            {lang === 'en' ? 'Return' : 'بازگشت'}
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};
