import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * SVG path definitions for scroll path variants
 * All paths use viewBox="0 0 100 100" for consistent scaling
 */
const PATH_VARIANTS = {
  curve: 'M 0 50 Q 25 20, 50 50 T 100 50',
  horizontal: 'M 0 50 L 100 50',
  vertical: 'M 50 0 L 50 100',
  wave: 'M 0 50 Q 12.5 30, 25 50 T 50 50 Q 62.5 30, 75 50 T 100 50',
} as const;

interface ScrollPathProps {
  /**
   * Additional CSS classes for the container
   */
  className?: string;

  /**
   * Path variant to render
   * @default 'curve'
   */
  variant?: 'curve' | 'horizontal' | 'vertical' | 'wave';

  /**
   * Stroke width in pixels
   * @default 2
   */
  strokeWidth?: number;

  /**
   * Stroke color (supports CSS variables)
   * @default 'var(--accent)'
   */
  color?: string;

  /**
   * Scroll offset to start animation (0-1 range)
   * Delays the animation start point in the scroll timeline
   * @default 0
   */
  delay?: number;
}

/**
 * ScrollPath Component
 *
 * Decorative SVG paths that animate their stroke on scroll, creating elegant
 * visual dividers between sections. The path draws progressively from 0 to 1
 * as the user scrolls through the viewport.
 *
 * Technical Implementation:
 * - useScroll tracks scroll progress relative to viewport intersection
 * - useTransform maps scroll progress to pathLength (0 → 1)
 * - useSpring adds smooth inertia for fluid animation
 * - Uses Framer Motion's pathLength style property for efficient stroke animation
 * - vectorEffect="non-scaling-stroke" maintains consistent stroke width across scaling
 *
 * Performance Considerations:
 * - SVG path animation is GPU-accelerated via transform
 * - Spring physics are optimized with restDelta to prevent unnecessary renders
 * - Path complexity should be balanced against performance needs
 *
 * @example
 * ```tsx
 * // Default curve variant
 * <ScrollPath className="h-24 my-12" />
 *
 * // Horizontal divider with custom color
 * <ScrollPath variant="horizontal" color="#FF4D00" className="h-px w-full" />
 *
 * // Wave with delay for staggered appearance
 * <ScrollPath variant="wave" delay={0.2} strokeWidth={3} />
 *
 * // Vertical path for sidebar
 * <ScrollPath variant="vertical" className="w-px h-screen" />
 * ```
 */
export function ScrollPath({
  className = '',
  variant = 'curve',
  strokeWidth = 2,
  color = 'var(--accent)',
  delay = 0,
}: ScrollPathProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of the container element as it enters/exits viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Apply delay by transforming scroll progress range
  // If delay is 0.2, animation starts at 20% scroll progress and completes at 80%
  const delayedProgress = useTransform(
    scrollYProgress,
    [delay, Math.min(delay + 0.6, 1)],
    [0, 1]
  );

  // Smooth the animation with spring physics for natural motion
  const pathLength = useSpring(delayedProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const pathData = PATH_VARIANTS[variant];

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
      aria-hidden="true"
    >
      <svg
        className="w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <motion.path
          d={pathData}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          style={{
            pathLength,
          }}
        />
      </svg>
    </div>
  );
}

/**
 * Specialized variant components for semantic clarity and convenience
 */

export function CurveScrollPath(props: Omit<ScrollPathProps, 'variant'>) {
  return <ScrollPath {...props} variant="curve" />;
}

export function HorizontalScrollPath(props: Omit<ScrollPathProps, 'variant'>) {
  return <ScrollPath {...props} variant="horizontal" />;
}

export function VerticalScrollPath(props: Omit<ScrollPathProps, 'variant'>) {
  return <ScrollPath {...props} variant="vertical" />;
}

export function WaveScrollPath(props: Omit<ScrollPathProps, 'variant'>) {
  return <ScrollPath {...props} variant="wave" />;
}
