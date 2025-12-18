'use client';

import React, { useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  Variants,
} from 'framer-motion';

/**
 * Animation variant types for the Reveal component
 * Each variant is optimized for specific use cases in Awwwards-quality designs
 */
type AnimationVariant =
  | 'fade-up'
  | 'dramatic'
  | 'slide-up'
  | 'scale-fade'
  | 'mask-reveal'
  | 'parallax'
  | 'stagger-children'
  // New luxury variants
  | 'line-by-line'
  | 'horizontal-expand'
  | 'blur-scale'
  | 'split-reveal'
  | 'clip-left'
  | 'clip-bottom';

/**
 * Easing curves designed for premium animation feel
 */
const EASING = {
  dramatic: [0.16, 1, 0.3, 1] as const, // Power3.out equivalent
  smooth: [0.23, 1, 0.32, 1] as const, // Expo.out
  luxury: [0.19, 1, 0.22, 1] as const, // Even smoother for luxury feel
  quint: [0.22, 1, 0.36, 1] as const, // Ease-out-quint
} as const;

/**
 * Props interface for the Reveal component
 */
interface RevealProps {
  children: React.ReactNode;
  width?: 'fit-content' | '100%';
  className?: string;
  /** Delay in milliseconds before animation starts */
  delay?: number;
  /** Animation variant to use */
  variant?: AnimationVariant;
  /** Parallax intensity (0-1 scale, default 0.15) - only applies to parallax variant */
  parallaxIntensity?: number;
  /** IntersectionObserver rootMargin for triggering animations */
  triggerMargin?: string;
}

/**
 * Props interface for RevealChild component (used with stagger-children)
 */
interface RevealChildProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Animation variant configurations
 * Each variant is tuned for specific UI elements and emotional impact
 */
const getAnimationVariants = (
  variant: AnimationVariant,
  shouldReduceMotion: boolean
): Variants => {
  if (shouldReduceMotion) {
    return {
      hidden: { opacity: 1 },
      visible: { opacity: 1 },
    };
  }

  switch (variant) {
    case 'fade-up':
      return {
        hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 0.8,
            ease: EASING.smooth,
          },
        },
      };

    case 'dramatic':
      return {
        hidden: { opacity: 0, y: 120, filter: 'blur(20px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 1.2,
            ease: EASING.dramatic,
          },
        },
      };

    case 'slide-up':
      return {
        hidden: { opacity: 0, y: 80, filter: 'blur(12px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 0.9,
            ease: EASING.smooth,
          },
        },
      };

    case 'scale-fade':
      return {
        hidden: { opacity: 0, scale: 0.92, filter: 'blur(8px)' },
        visible: {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          transition: {
            duration: 0.7,
            ease: EASING.smooth,
          },
        },
      };

    case 'mask-reveal':
      return {
        hidden: { clipPath: 'inset(100% 0 0 0)', filter: 'blur(4px)' },
        visible: {
          clipPath: 'inset(0 0 0 0)',
          filter: 'blur(0px)',
          transition: {
            duration: 0.8,
            ease: EASING.dramatic,
          },
        },
      };

    case 'stagger-children':
      return {
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
            delayChildren: 0.05,
          },
        },
      };

    // New luxury animation variants
    case 'line-by-line':
      return {
        hidden: { clipPath: 'inset(0 0 100% 0)' },
        visible: {
          clipPath: 'inset(0 0 0% 0)',
          transition: {
            duration: 0.9,
            ease: EASING.luxury,
          },
        },
      };

    case 'horizontal-expand':
      return {
        hidden: { scaleX: 0, opacity: 0 },
        visible: {
          scaleX: 1,
          opacity: 1,
          transition: {
            duration: 0.8,
            ease: EASING.quint,
          },
        },
      };

    case 'blur-scale':
      return {
        hidden: { opacity: 0, scale: 0.85, filter: 'blur(20px)' },
        visible: {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          transition: {
            duration: 1.0,
            ease: EASING.luxury,
          },
        },
      };

    case 'split-reveal':
      return {
        hidden: { clipPath: 'inset(0 50% 0 50%)' },
        visible: {
          clipPath: 'inset(0 0% 0 0%)',
          transition: {
            duration: 0.7,
            ease: EASING.smooth,
          },
        },
      };

    case 'clip-left':
      return {
        hidden: { clipPath: 'inset(0 100% 0 0)' },
        visible: {
          clipPath: 'inset(0 0% 0 0)',
          transition: {
            duration: 1.2,
            ease: EASING.luxury,
          },
        },
      };

    case 'clip-bottom':
      return {
        hidden: { clipPath: 'inset(100% 0 0 0)' },
        visible: {
          clipPath: 'inset(0% 0 0 0)',
          transition: {
            duration: 1.0,
            ease: EASING.luxury,
          },
        },
      };

    default:
      return {
        hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 0.8,
            ease: EASING.smooth,
          },
        },
      };
  }
};

/**
 * Child animation variants for stagger-children parent
 */
const childVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.6,
      ease: EASING.smooth,
    },
  },
};

/**
 * Reveal Component
 *
 * A versatile animation component supporting multiple Awwwards-quality variants.
 * Optimized for performance and accessibility with respect for user preferences.
 *
 * @example
 * ```tsx
 * // Default fade-up animation
 * <Reveal>
 *   <h1>Welcome</h1>
 * </Reveal>
 *
 * // Dramatic hero animation
 * <Reveal variant="dramatic" delay={200}>
 *   <h1>Hero Title</h1>
 * </Reveal>
 *
 * // Parallax background element
 * <Reveal variant="parallax" parallaxIntensity={0.2}>
 *   <div>Background Element</div>
 * </Reveal>
 *
 * // Staggered list items
 * <Reveal variant="stagger-children">
 *   <RevealChild><div>Item 1</div></RevealChild>
 *   <RevealChild><div>Item 2</div></RevealChild>
 *   <RevealChild><div>Item 3</div></RevealChild>
 * </Reveal>
 * ```
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  width = 'fit-content',
  className = '',
  delay = 0,
  variant = 'fade-up' as AnimationVariant,
  parallaxIntensity = 0.15,
  triggerMargin = '-10%',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
  });
  const shouldReduceMotion = useReducedMotion();

  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Convert parallaxIntensity (0-1) to pixel values for transform
  const parallaxRange = parallaxIntensity * 200; // 0.15 default = 30px range
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [parallaxRange, -parallaxRange]
  );

  // Get animation variants based on selected variant
  const selectedVariant = variant;
  const variants = getAnimationVariants(selectedVariant, shouldReduceMotion || false);

  // Apply delay to transition
  const variantsWithDelay = {
    ...variants,
    visible: {
      ...variants.visible,
      transition: {
        ...(variants.visible as any).transition,
        delay: shouldReduceMotion ? 0 : delay / 1000,
      },
    },
  };

  // Parallax variant uses different animation approach
  if (selectedVariant === 'parallax' && !shouldReduceMotion) {
    return (
      <div ref={ref} style={{ width }} className={`relative ${className}`}>
        <motion.div style={{ y }}>{children}</motion.div>
      </div>
    );
  }

  return (
    <div ref={ref} style={{ width }} className={`relative ${className}`}>
      <motion.div
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={variantsWithDelay}
      >
        {children}
      </motion.div>
    </div>
  );
};

/**
 * RevealChild Component
 *
 * Used as direct children of Reveal component with stagger-children variant.
 * Automatically inherits staggered animation timing from parent.
 *
 * @example
 * ```tsx
 * <Reveal variant="stagger-children">
 *   <RevealChild><Card>Card 1</Card></RevealChild>
 *   <RevealChild><Card>Card 2</Card></RevealChild>
 *   <RevealChild><Card>Card 3</Card></RevealChild>
 * </Reveal>
 * ```
 */
export const RevealChild: React.FC<RevealChildProps> = ({
  children,
  className = '',
}) => {
  const shouldReduceMotion = useReducedMotion();

  const variants = shouldReduceMotion
    ? {
        hidden: { opacity: 1 },
        visible: { opacity: 1 },
      }
    : childVariants;

  return (
    <motion.div variants={variants} className={className}>
      {children}
    </motion.div>
  );
};