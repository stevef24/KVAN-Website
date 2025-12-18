'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface WaterBackgroundProps {
  /** Progress from 0 to 100 */
  progress: number;
}

/**
 * Swiss Minimalist Journey Background
 *
 * Monochrome design with subtle geometric shapes and
 * a progress line indicator. No gradients, no colors.
 */
export const WaterBackground: React.FC<WaterBackgroundProps> = ({ progress }) => {
  const reducedMotion = useReducedMotion();
  const clampedProgress = Math.max(0, Math.min(100, progress));

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-background">

      {/* L-Corner Top Left */}
      <div className="absolute top-12 left-12 md:top-16 md:left-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="w-16 md:w-24 h-px bg-border" />
          <div className="w-px h-16 md:h-24 bg-border" />
        </motion.div>
      </div>

      {/* L-Corner Bottom Right */}
      <div className="absolute bottom-24 right-12 md:bottom-28 md:right-16">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-col items-end"
        >
          <div className="w-16 md:w-24 h-px bg-border" />
          <div className="w-px h-16 md:h-24 bg-border self-end" />
        </motion.div>
      </div>

      {/* Diagonal Line (very subtle) */}
      <motion.div
        className="absolute top-0 right-0 w-[1px] h-[40vh] origin-top-right hidden md:block"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, var(--border-strong) 50%, transparent 100%)',
          transform: 'rotate(-35deg) translateX(30vw)',
        }}
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 1.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Dot Grid Pattern (3x3, very subtle) */}
      <div className="absolute top-1/4 right-1/4 hidden lg:block">
        <motion.div
          className="grid grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          {[...Array(9)].map((_, i) => (
            <div
              key={i}
              className="w-1 h-1 rounded-full bg-border"
            />
          ))}
        </motion.div>
      </div>

      {/* Progress Line - Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-border">
        <motion.div
          className="h-full bg-[var(--journey-progress)] origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: clampedProgress / 100 }}
          transition={reducedMotion ? { duration: 0 } : {
            duration: 0.8,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      </div>

      {/* Vertical accent line on left (stage indicator) */}
      <div className="absolute left-0 top-0 bottom-0 w-px">
        <motion.div
          className="w-full bg-[var(--journey-progress)] origin-top"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: clampedProgress / 100 }}
          transition={reducedMotion ? { duration: 0 } : {
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
        />
      </div>

      {/* Cross mark at center (very subtle, appears at 50%+) */}
      {clampedProgress >= 50 && (
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative">
            <div className="w-6 h-px bg-border absolute top-1/2 left-1/2 -translate-x-1/2" />
            <div className="w-px h-6 bg-border absolute top-1/2 left-1/2 -translate-y-1/2" />
          </div>
        </motion.div>
      )}
    </div>
  );
};
