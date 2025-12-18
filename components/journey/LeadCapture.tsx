'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Loader2 } from 'lucide-react';

export type LeadTimeframe = '30d' | '90d' | '6m' | '1y' | null;

export interface LeadFormData {
  email: string;
  name: string;
  timeframe: LeadTimeframe;
}

interface LeadCaptureProps {
  dream: string;
  fearLabel: string;
  lang: 'en' | 'fa';
  initialEmail?: string;
  initialName?: string;
  isSubmitting?: boolean;
  error?: string | null;
  onSubmit: (data: LeadFormData) => void;
  onReturn?: () => void;
}

const TIMEFRAMES = {
  en: [
    { id: '30d' as const, label: '30 DAYS' },
    { id: '90d' as const, label: '90 DAYS' },
    { id: '6m' as const, label: '6 MONTHS' },
    { id: '1y' as const, label: 'THIS YEAR' },
  ],
  fa: [
    { id: '30d' as const, label: '۳۰ روز' },
    { id: '90d' as const, label: '۹۰ روز' },
    { id: '6m' as const, label: '۶ ماه' },
    { id: '1y' as const, label: 'امسال' },
  ],
};

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const LeadCapture: React.FC<LeadCaptureProps> = ({
  dream,
  fearLabel,
  lang,
  initialEmail = '',
  initialName = '',
  isSubmitting = false,
  error = null,
  onSubmit,
  onReturn,
}) => {
  const [email, setEmail] = useState(initialEmail);
  const [name, setName] = useState(initialName);
  const [timeframe, setTimeframe] = useState<LeadTimeframe>(null);
  const fieldAlign = lang === 'fa' ? 'text-right' : 'text-left';

  const emailValid = useMemo(() => {
    const cleaned = email.trim();
    return cleaned.length > 3 && isValidEmail(cleaned);
  }, [email]);

  const timeframes = TIMEFRAMES[lang];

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
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          {lang === 'en' ? '03 — COMMIT' : 'پرده سوم — تعهد'}
        </motion.span>

        <motion.h2
          className="text-[clamp(2.25rem,6vw,4rem)] font-display font-bold uppercase text-foreground mb-4 leading-[0.95] tracking-[-0.02em]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {lang === 'en' ? 'YOUR MAP' : 'نقشه‌ات'}
        </motion.h2>

        <motion.p
          className="text-body font-serif italic text-foreground-muted mb-10 md:mb-12 leading-relaxed max-w-lg mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          {lang === 'en'
            ? `We'll send you a note with your dream, the fear you named, and your next step.`
            : `یک پیام کوتاه برایتان می‌فرستیم با رویایتان و گام بعدی شما.`
          }
        </motion.p>

        <motion.form
          onSubmit={(e) => {
            e.preventDefault();
            if (!emailValid || isSubmitting) return;
            onSubmit({
              email: email.trim(),
              name: name.trim(),
              timeframe,
            });
          }}
          className="space-y-8"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          {/* Email & Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`space-y-2 ${fieldAlign}`}>
              <label className="text-micro font-mono uppercase tracking-[0.15em] text-foreground-subtle block">
                {lang === 'en' ? 'Email' : 'ایمیل'}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={lang === 'en' ? 'you@domain.com' : 'you@domain.com'}
                className="w-full bg-transparent border-b border-border py-4 text-body-lg font-serif italic text-foreground text-left placeholder:text-foreground-subtle focus:outline-none focus:border-accent transition-colors duration-300"
                autoComplete="email"
                inputMode="email"
                dir="ltr"
                required
                aria-label={lang === 'en' ? 'Enter your email' : 'ایمیل خود را وارد کنید'}
              />
            </div>

            <div className={`space-y-2 ${fieldAlign}`}>
              <label className="text-micro font-mono uppercase tracking-[0.15em] text-foreground-subtle block">
                {lang === 'en' ? 'Name (optional)' : 'نام (اختیاری)'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === 'en' ? 'First name' : 'نام'}
                className={`w-full bg-transparent border-b border-border py-4 text-body-lg font-serif italic text-foreground placeholder:text-foreground-subtle focus:outline-none focus:border-accent transition-colors duration-300 ${fieldAlign}`}
                autoComplete="given-name"
                dir={lang === 'fa' ? 'rtl' : 'ltr'}
                aria-label={lang === 'en' ? 'Enter your name' : 'نام خود را وارد کنید'}
              />
            </div>
          </div>

          {/* Time Horizon */}
          <div className="space-y-3">
            <span className="text-micro font-mono uppercase tracking-[0.15em] text-foreground-subtle block text-left">
              {lang === 'en' ? 'Time Horizon (optional)' : 'افق زمانی (اختیاری)'}
            </span>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {timeframes.map((t) => {
                const active = timeframe === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTimeframe(active ? null : t.id)}
                    className={`border px-3 py-3 text-micro font-mono uppercase tracking-[0.1em] transition-colors duration-300 cursor-pointer ${
                      active
                        ? 'border-accent text-accent bg-accent/5'
                        : 'border-border text-foreground-muted hover:border-border-strong hover:text-foreground'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <motion.button
              type="submit"
              className="group relative px-8 py-4 border border-border-strong text-foreground font-mono text-caption uppercase tracking-[0.2em] transition-all duration-300 hover:border-foreground-muted hover:bg-surface focus:outline-none focus:ring-1 focus:ring-accent/30 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              disabled={!emailValid || isSubmitting}
            >
              <span className="inline-flex items-center gap-3">
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {lang === 'en' ? 'Sending' : 'در حال ارسال'}
                  </>
                ) : (
                  <>
                    {lang === 'en' ? 'Send' : 'ارسال'}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </span>
            </motion.button>

            {onReturn && (
              <button
                type="button"
                onClick={onReturn}
                className="px-8 py-4 border border-border text-foreground-muted font-mono text-caption uppercase tracking-[0.2em] hover:border-border-strong hover:text-foreground transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-accent/20 cursor-pointer"
              >
                {lang === 'en' ? 'Return' : 'بازگشت'}
              </button>
            )}
          </div>

          {/* Error & Privacy */}
          <div className="space-y-2 pt-2">
            {error && (
              <p className="text-[13px] text-foreground-muted">
                {error}
              </p>
            )}
            <p className="text-micro font-mono text-foreground-subtle tracking-wide">
              {lang === 'en'
                ? 'No spam. One message to start.'
                : 'بدون اسپم. فقط یک پیام برای شروع.'}
            </p>
          </div>
        </motion.form>
      </div>
    </motion.div>
  );
};
