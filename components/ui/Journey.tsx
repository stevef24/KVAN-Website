'use client';

import React, { useState, useCallback, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { WaterBackground } from './WaterBackground';
import { DreamInput } from '../journey/DreamInput';
import { FearSelection } from '../journey/FearSelection';
import { LeadCapture, LeadFormData } from '../journey/LeadCapture';
import { Manifesto } from '../journey/Manifesto';

// ─────────────────────────────────────────────────────────────
// TYPES & CONSTANTS
// ─────────────────────────────────────────────────────────────

type JourneyStage = 0 | 1 | 2 | 3;

interface JourneyState {
  dream: string;
  selectedFear: string | null;
}

const LEAD_STORAGE_KEY = 'horizon_lead_v1';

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
} as const;

// Progress percentage for each stage
const STAGE_PROGRESS: Record<JourneyStage, number> = {
  0: 25,
  1: 50,
  2: 75,
  3: 100,
};

// ─────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────

interface JourneyProps {
  lang?: 'en' | 'fa';
  onReturn?: () => void;
}

export const Journey: React.FC<JourneyProps> = ({
  lang = 'en',
  onReturn,
}) => {

  // Stage state
  const [stage, setStage] = useState<JourneyStage>(0);

  // Journey data
  const [journeyState, setJourneyState] = useState<JourneyState>({
    dream: '',
    selectedFear: null,
  });
  const [dreamDraft, setDreamDraft] = useState('');

  // Lead capture state
  const [leadStatus, setLeadStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');
  const [leadError, setLeadError] = useState<string | null>(null);
  const [leadPrefillEmail, setLeadPrefillEmail] = useState('');
  const [leadPrefillName, setLeadPrefillName] = useState('');

  // Derived values
  const fearLabel = useMemo(() => {
    const fear = journeyState.selectedFear;
    if (!fear) return '';
    const labels = FEAR_LABELS[lang] as Record<string, string>;
    return labels[fear] ?? fear;
  }, [journeyState.selectedFear, lang]);

  const progress = STAGE_PROGRESS[stage];
  const stageName = useMemo(() => {
    if (lang === 'en') {
      return stage === 0 ? 'DREAM' : stage === 1 ? 'FEAR' : stage === 2 ? 'COMMIT' : 'FREEDOM';
    }
    return stage === 0 ? 'رویا' : stage === 1 ? 'ترس' : stage === 2 ? 'تعهد' : 'آزادی';
  }, [stage, lang]);

  // Load prefill data from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LEAD_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (typeof parsed?.email === 'string') setLeadPrefillEmail(parsed.email);
      if (typeof parsed?.name === 'string') setLeadPrefillName(parsed.name);
    } catch {
      // ignore
    }
  }, []);

  // ─────────────────────────────────────────────────────────────
  // HANDLERS
  // ─────────────────────────────────────────────────────────────

  const handleDreamChange = useCallback((next: string) => {
    setDreamDraft(next);
  }, []);

  const handleDreamSubmit = useCallback((dream: string) => {
    setJourneyState((prev) => ({ ...prev, dream }));
    setDreamDraft(dream);
    setStage(1);
  }, []);

  const handleFearSelect = useCallback((fear: string) => {
    setJourneyState((prev) => ({ ...prev, selectedFear: fear }));
    setStage(2);
  }, []);

  const handleLeadSubmit = useCallback(
    async (data: LeadFormData) => {
      setLeadStatus('submitting');
      setLeadError(null);

      const payload = {
        source: 'journey',
        createdAt: new Date().toISOString(),
        lang,
        email: data.email,
        name: data.name || undefined,
        timeframe: data.timeframe || undefined,
        dream: dreamDraft || journeyState.dream,
        fear: journeyState.selectedFear,
      } as const;

      try {
        // Save to localStorage
        try {
          localStorage.setItem(
            LEAD_STORAGE_KEY,
            JSON.stringify({
              email: data.email,
              name: data.name,
              updatedAt: payload.createdAt,
            })
          );
        } catch {
          // ignore
        }

        setLeadPrefillEmail(data.email);
        setLeadPrefillName(data.name);

        // Send to webhook if configured
        const endpoint = import.meta.env.VITE_LEAD_ENDPOINT;
        if (endpoint) {
          const res = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          if (!res.ok) {
            throw new Error(`Lead endpoint failed: ${res.status}`);
          }
        }

        setLeadStatus('submitted');
        setStage(3);
      } catch {
        setLeadStatus('idle');
        setLeadError(
          lang === 'en'
            ? 'Could not send right now. Please try again.'
            : 'در حال حاضر ارسال ممکن نیست. لطفاً دوباره تلاش کنید.'
        );
      }
    },
    [dreamDraft, journeyState.dream, journeyState.selectedFear, lang]
  );

  const handleBookSession = useCallback(() => {
    window.open('https://calendly.com', '_blank');
  }, []);

  const handleReturn = useCallback(() => {
    if (onReturn) {
      onReturn();
    }
  }, [onReturn]);

  const handleReset = useCallback(() => {
    setStage(0);
    setJourneyState({ dream: '', selectedFear: null });
    setDreamDraft('');
    setLeadStatus('idle');
    setLeadError(null);
  }, []);

  // ─────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────

  return (
    <div className="fixed inset-0 bg-background text-foreground overflow-hidden">
      {/* Animated water background */}
      <WaterBackground progress={progress} />

      {/* Content layer - relative container for absolute positioned stage components */}
      <div className="relative z-10 h-full">
        <AnimatePresence mode="wait">
          {stage === 0 && (
            <DreamInput
              key="dream"
              onSubmit={handleDreamSubmit}
              dream={dreamDraft}
              onDreamChange={handleDreamChange}
              lang={lang}
            />
          )}

          {stage === 1 && (
            <FearSelection
              key="fear"
              dream={journeyState.dream}
              onSelect={handleFearSelect}
              lang={lang}
            />
          )}

          {stage === 2 && (
            <LeadCapture
              key="lead"
              dream={journeyState.dream}
              fearLabel={fearLabel}
              initialEmail={leadPrefillEmail}
              initialName={leadPrefillName}
              isSubmitting={leadStatus === 'submitting'}
              error={leadError}
              onSubmit={handleLeadSubmit}
              onReturn={handleReturn}
              lang={lang}
            />
          )}

          {stage === 3 && (
            <Manifesto
              key="manifesto"
              dream={journeyState.dream}
              fear={journeyState.selectedFear || ''}
              onBookSession={handleBookSession}
              onReturn={handleReturn}
              lang={lang}
            />
          )}
        </AnimatePresence>

        {/* Minimal Progress Indicator - Swiss Style */}
        <div className="absolute bottom-10 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <div className="md:hidden text-micro font-mono uppercase tracking-[0.25em] text-foreground-subtle">
            {lang === 'en'
              ? `${String(stage + 1).padStart(2, '0')} / 04 — ${stageName}`
              : `${stage + 1} / 4 — ${stageName}`
            }
          </div>

          <div className="flex items-center gap-2">
            {[0, 1, 2, 3].map((s) => (
              <motion.div
                key={s}
                className="relative"
                initial={false}
              >
                <div className={`w-8 h-px transition-all duration-500 ${
                  s <= stage ? 'bg-[var(--journey-progress)]' : 'bg-border'
                }`} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stage Label - Minimal */}
        <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden md:block">
          <motion.div
            key={stage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-micro font-mono uppercase tracking-[0.25em] text-foreground-subtle"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            {stageName}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// Export as Component for backward compatibility
export const Component = Journey;
