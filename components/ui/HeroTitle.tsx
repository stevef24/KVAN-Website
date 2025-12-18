'use client';

import React, { useMemo } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  Variants,
} from 'framer-motion';

/**
 * Easing curves for premium animation feel
 */
const EASING = {
  luxury: [0.16, 1, 0.3, 1] as const,
  dramatic: [0.19, 1, 0.22, 1] as const,
} as const;

interface HeroTitleProps {
  /** First line text (animated with character stagger) */
  line1: string;
  /** Second line text (animated with clip-path reveal) */
  line2: string;
  /** Optional className for the container */
  className?: string;
  /** Delay before animation starts (ms) */
  delay?: number;
  /** Stagger delay between characters (ms) */
  charStagger?: number;
}

/**
 * HeroTitle Component
 *
 * Creates a dramatic two-line hero title with award-winning animation:
 * - Line 1: Character-by-character stagger animation from below
 * - Line 2: Elegant clip-path reveal from left
 *
 * @example
 * ```tsx
 * <HeroTitle
 *   line1="MODERN"
 *   line2="Rebel."
 *   delay={200}
 * />
 * ```
 */
export const HeroTitle: React.FC<HeroTitleProps> = ({
  line1,
  line2,
  className = '',
  delay = 0,
  charStagger = 30,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const shouldReduceMotion = useReducedMotion();

  // Split line1 into characters
  const characters = useMemo(() => line1.split(''), [line1]);

  // Character animation variants
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: charStagger / 1000,
        delayChildren: delay / 1000,
      },
    },
  };

  const charVariants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
      }
    : {
        hidden: {
          y: '120%',
          opacity: 0,
        },
        visible: {
          y: '0%',
          opacity: 1,
          transition: {
            duration: 0.8,
            ease: EASING.luxury,
          },
        },
      };

  // Line 2 clip-path reveal variants
  const line2Variants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
      }
    : {
        hidden: {
          clipPath: 'inset(0 100% 0 0)',
          opacity: 0,
        },
        visible: {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          transition: {
            duration: 1.2,
            ease: EASING.dramatic,
            delay: (delay + characters.length * charStagger + 200) / 1000,
          },
        },
      };

  return (
    <div ref={ref} className={className}>
      {/* Line 1 - Character Stagger */}
      <motion.h1
        className="text-[11vw] md:text-[9vw] lg:text-[8vw] font-display font-extrabold uppercase leading-[1.1] tracking-[-0.03em]"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <span className="sr-only">{line1}</span>
        <span aria-hidden="true" className="inline-flex">
          {characters.map((char, i) => (
            <span key={`${char}-${i}`} className="overflow-hidden inline-block">
              <motion.span
                variants={charVariants}
                className="inline-block text-accent"
                style={{
                  display: char === ' ' ? 'inline' : 'inline-block',
                  width: char === ' ' ? '0.25em' : 'auto',
                }}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </span>
      </motion.h1>

      {/* Line 2 - Clip Path Reveal */}
      <motion.div
        className="overflow-hidden"
        variants={line2Variants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <span className="text-[11vw] md:text-[9vw] lg:text-[8vw] font-serif italic font-light text-foreground leading-[1.1] tracking-[-0.02em] block">
          {line2}
        </span>
      </motion.div>
    </div>
  );
};

/**
 * Animated subtitle component with blur-up effect
 */
interface HeroSubtitleProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const HeroSubtitle: React.FC<HeroSubtitleProps> = ({
  children,
  className = '',
  delay = 800,
}) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = shouldReduceMotion
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
      }
    : {
        hidden: {
          opacity: 0,
          y: 40,
          filter: 'blur(15px)',
        },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 1.0,
            ease: EASING.luxury,
            delay: delay / 1000,
          },
        },
      };

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={variants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {children}
    </motion.div>
  );
};

/**
 * Animated scroll indicator with morphing line
 */
interface ScrollIndicatorProps {
  className?: string;
  delay?: number;
}

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  className = '',
  delay = 1500,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: delay / 1000,
        duration: 0.6,
      },
    },
  };

  const lineVariants: Variants = shouldReduceMotion
    ? {}
    : {
        animate: {
          scaleY: [0, 1, 1, 0],
          originY: ['0%', '0%', '100%', '100%'],
          transition: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        },
      };

  return (
    <motion.div
      className={`flex flex-col items-center gap-3 ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <span className="text-micro uppercase tracking-[0.3em] text-foreground-subtle">
        Scroll
      </span>
      <div className="relative h-12 w-px">
        <div className="absolute inset-0 bg-foreground/10" />
        <motion.div
          className="absolute inset-0 bg-accent origin-top"
          variants={lineVariants}
          animate="animate"
        />
      </div>
    </motion.div>
  );
};

export default HeroTitle;
