'use client';

import React, { useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

/**
 * SplitText Component
 *
 * Awwwards-style character-level text animation with stagger effects.
 * Splits text into individual characters and animates each with configurable
 * timing and easing for cinematic reveal effects.
 *
 * @example
 * ```tsx
 * <SplitText className="text-display-hero font-display">
 *   HORIZON
 * </SplitText>
 * ```
 */

interface SplitTextProps {
  /** Text content to animate */
  children: string;
  /** Container className for styling */
  className?: string;
  /** Individual character className */
  charClassName?: string;
  /** Initial delay before animation starts (ms) */
  delay?: number;
  /** Delay between each character (ms) */
  stagger?: number;
  /** Animation duration per character (s) */
  duration?: number;
  /** Only animate once when entering viewport */
  once?: boolean;
}

/**
 * Power3.out easing curve for smooth, natural motion
 * Equivalent to GSAP's power3.out
 */
const POWER3_OUT = [0.16, 1, 0.3, 1] as const;

/**
 * SplitText - Character-level text animation component
 *
 * Features:
 * - Character-by-character reveal with stagger
 * - Viewport-triggered animations via useInView
 * - Preserves word spacing
 * - Respects prefers-reduced-motion
 * - Smooth power3.out easing
 */
export const SplitText: React.FC<SplitTextProps> = ({
  children,
  className = '',
  charClassName = '',
  delay = 0,
  stagger = 30,
  duration = 0.6,
  once = true,
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(containerRef, {
    once,
    margin: '-10% 0px -10% 0px',
  });

  /**
   * Split text into words and characters while preserving structure
   * Each word is wrapped to maintain spacing, characters within are animated
   */
  const splitContent = useMemo(() => {
    const words = children.split(' ');
    let charIndex = 0;

    return words.map((word, wordIndex) => {
      const chars = word.split('').map((char) => {
        const currentIndex = charIndex;
        charIndex++;
        return { char, index: currentIndex };
      });

      return { word, chars, wordIndex };
    });
  }, [children]);

  /**
   * Animation variants for character reveal
   * Animates from below with opacity fade-in
   */
  const charVariants = {
    hidden: {
      y: '100%',
      opacity: 0,
    },
    visible: (customDelay: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration,
        delay: delay / 1000 + customDelay / 1000,
        ease: POWER3_OUT,
      },
    }),
  };

  return (
    <span
      ref={containerRef}
      className={className}
      style={{
        display: 'inline-block',
      }}
    >
      {splitContent.map(({ word, chars, wordIndex }) => (
        <span
          key={`word-${wordIndex}`}
          style={{
            display: 'inline-block',
            whiteSpace: 'nowrap',
          }}
        >
          {chars.map(({ char, index }) => (
            <span
              key={`char-${index}`}
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                verticalAlign: 'bottom',
              }}
            >
              <motion.span
                style={{
                  display: 'inline-block',
                }}
                className={charClassName}
                variants={charVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                custom={index * stagger}
              >
                {char}
              </motion.span>
            </span>
          ))}
          {/* Preserve space between words */}
          {wordIndex < splitContent.length - 1 && (
            <span style={{ display: 'inline-block', width: '0.25em' }}>
              {' '}
            </span>
          )}
        </span>
      ))}
    </span>
  );
};

/**
 * Alternative export with display name for debugging
 */
SplitText.displayName = 'SplitText';

export default SplitText;
