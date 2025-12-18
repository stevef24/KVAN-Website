'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface DreamInputProps {
  onSubmit: (dream: string) => void;
  dream: string;
  onDreamChange: (dream: string) => void;
  lang: 'en' | 'fa';
}

export const DreamInput: React.FC<DreamInputProps> = ({ onSubmit, dream, onDreamChange, lang }) => {
  const [placeholder, setPlaceholder] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const placeholderText = lang === 'en'
    ? 'I secretly dream of...'
    : 'رویای پنهان من این است که...';

  // Typewriter effect for placeholder
  useEffect(() => {
    let index = 0;
    setPlaceholder('');
    setIsTyping(true);

    const interval = setInterval(() => {
      if (index < placeholderText.length) {
        setPlaceholder(placeholderText.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [placeholderText]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dream.length >= 3) {
      onSubmit(dream);
    }
  };

  const canSubmit = dream.length >= 3;

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center px-6 pointer-events-auto z-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-center w-full max-w-xl">
        {/* Stage Label */}
        <motion.span
          className="text-caption font-mono uppercase tracking-[0.25em] text-foreground-subtle mb-10 md:mb-12 block"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {lang === 'en' ? '01 — DREAM' : 'پرده اول — رویا'}
        </motion.span>

        {/* Title */}
        <motion.h1
          className="text-[clamp(2.75rem,8vw,5rem)] font-display font-bold uppercase text-foreground mb-4 leading-[0.9] tracking-[-0.02em]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? 'DREAM' : 'رویا'}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-body font-serif italic text-foreground-muted mb-10 md:mb-12 leading-relaxed max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {lang === 'en'
            ? "You've climbed the mountain, but the view feels empty. What was lost in transit?"
            : 'شما قله را فتح کرده‌اید، اما منظره خالی به نظر می‌رسد.'
          }
        </motion.p>

        {/* Input Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-10"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div className="relative">
            <input
              type="text"
              value={dream}
              onChange={(e) => onDreamChange(e.target.value)}
              placeholder={placeholder + (isTyping ? '|' : '')}
              className="w-full bg-transparent border-b border-border py-5 text-[clamp(1.25rem,3vw,1.75rem)] font-serif italic text-foreground text-center placeholder:text-foreground-subtle focus:outline-none focus:border-accent transition-colors duration-300"
              autoFocus
              aria-label={lang === 'en' ? 'Enter your dream' : 'رویای خود را وارد کنید'}
            />
            {/* Underline indicator */}
            <motion.div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-[var(--journey-progress)]"
              initial={{ width: 0 }}
              animate={{ width: canSubmit ? '100%' : '0%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={!canSubmit}
            className="group relative inline-flex items-center gap-3 px-8 py-4 border border-border-strong text-foreground font-mono text-caption uppercase tracking-[0.2em] transition-all duration-300 hover:border-foreground-muted hover:bg-surface focus:outline-none focus:ring-1 focus:ring-accent/30 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          >
            <span>{lang === 'en' ? 'Continue' : 'ادامه'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
        </motion.form>
      </div>
    </motion.div>
  );
};
