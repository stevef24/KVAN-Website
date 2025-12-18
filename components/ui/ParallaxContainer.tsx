'use client';

import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  MotionValue,
} from 'framer-motion';

/**
 * Configuration for a single parallax layer
 */
interface ParallaxLayer {
  /** Unique identifier for the layer */
  id: string;
  /** React element to render in this layer */
  element: React.ReactNode;
  /** Speed multiplier: -1 to 1 (negative = opposite direction, 0.1 = slow, 1 = fast) */
  speed: number;
  /** Optional offset position */
  offset?: { x?: string | number; y?: string | number };
  /** Optional opacity range [start, end] */
  opacity?: { start: number; end: number };
  /** Optional z-index for layer stacking */
  zIndex?: number;
  /** Optional className for additional styling */
  className?: string;
}

interface ParallaxContainerProps {
  /** Main content children */
  children: React.ReactNode;
  /** Array of parallax layers to render behind/around content */
  layers?: ParallaxLayer[];
  /** Additional className for the container */
  className?: string;
  /** Scroll offset configuration for useScroll */
  scrollOffset?: [string, string];
}

/**
 * Spring configuration for smooth parallax movement
 */
const SPRING_CONFIG = {
  stiffness: 100,
  damping: 30,
  restDelta: 0.001,
};

/**
 * Individual parallax layer component
 */
const ParallaxLayer: React.FC<{
  layer: ParallaxLayer;
  scrollYProgress: MotionValue<number>;
  shouldReduceMotion: boolean | null;
}> = ({ layer, scrollYProgress, shouldReduceMotion }) => {
  // Calculate parallax range based on speed
  // speed: -1 to 1, converted to pixel range
  const parallaxRange = layer.speed * 200;

  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    [parallaxRange, -parallaxRange]
  );

  // Apply spring for smoother movement
  const y = useSpring(rawY, SPRING_CONFIG);

  // Optional opacity animation
  const opacity = layer.opacity
    ? useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [layer.opacity.start, 1, layer.opacity.end]
      )
    : 1;

  // If reduced motion, don't animate
  if (shouldReduceMotion) {
    return (
      <div
        className={`absolute pointer-events-none ${layer.className || ''}`}
        style={{
          left: layer.offset?.x || 0,
          top: layer.offset?.y || 0,
          zIndex: layer.zIndex || 0,
        }}
      >
        {layer.element}
      </div>
    );
  }

  return (
    <motion.div
      className={`absolute pointer-events-none ${layer.className || ''}`}
      style={{
        y,
        opacity,
        left: layer.offset?.x || 0,
        top: layer.offset?.y || 0,
        zIndex: layer.zIndex || 0,
      }}
    >
      {layer.element}
    </motion.div>
  );
};

/**
 * ParallaxContainer Component
 *
 * Creates a multi-layer parallax effect using Framer Motion's scroll-linked transforms.
 * Supports multiple layers with different speeds, creating depth and dimension.
 *
 * @example
 * ```tsx
 * <ParallaxContainer
 *   layers={[
 *     {
 *       id: 'gradient-orb',
 *       element: <div className="w-96 h-96 rounded-full bg-accent/10 blur-3xl" />,
 *       speed: 0.1,
 *       offset: { x: '70%', y: '60%' },
 *     },
 *     {
 *       id: 'geometric-lines',
 *       element: <GeometricLines />,
 *       speed: 0.3,
 *     },
 *   ]}
 * >
 *   <HeroContent />
 * </ParallaxContainer>
 * ```
 */
export const ParallaxContainer: React.FC<ParallaxContainerProps> = ({
  children,
  layers = [],
  className = '',
  scrollOffset = ['start end', 'end start'],
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: scrollOffset as unknown as ['start end', 'end start'],
  });

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* Parallax layers */}
      {layers.map((layer) => (
        <ParallaxLayer
          key={layer.id}
          layer={layer}
          scrollYProgress={scrollYProgress}
          shouldReduceMotion={shouldReduceMotion}
        />
      ))}

      {/* Main content - always on top */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

/**
 * Preset gradient orb for hero sections
 */
export const GradientOrb: React.FC<{
  color?: 'accent' | 'secondary' | 'custom';
  customColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  blur?: 'sm' | 'md' | 'lg' | 'xl';
}> = ({
  color = 'accent',
  customColor,
  size = 'lg',
  blur = 'xl',
}) => {
  const sizeClasses = {
    sm: 'w-48 h-48',
    md: 'w-64 h-64',
    lg: 'w-96 h-96',
    xl: 'w-[32rem] h-[32rem]',
  };

  const blurClasses = {
    sm: 'blur-2xl',
    md: 'blur-3xl',
    lg: 'blur-[80px]',
    xl: 'blur-[120px]',
  };

  const colorClasses = {
    accent: 'bg-accent',
    secondary: 'bg-secondary',
    custom: '',
  };

  return (
    <div
      className={`rounded-full opacity-15 ${sizeClasses[size]} ${blurClasses[blur]} ${colorClasses[color]}`}
      style={customColor ? { backgroundColor: customColor } : undefined}
    />
  );
};

/**
 * Preset geometric lines for backgrounds
 */
export const GeometricLines: React.FC<{
  variant?: 'cross' | 'diagonal' | 'grid';
  opacity?: number;
}> = ({ variant = 'cross', opacity = 0.1 }) => {
  if (variant === 'cross') {
    return (
      <div className="relative w-32 h-32" style={{ opacity }}>
        <div className="absolute top-1/2 left-0 w-full h-px bg-foreground" />
        <div className="absolute top-0 left-1/2 w-px h-full bg-foreground" />
      </div>
    );
  }

  if (variant === 'diagonal') {
    return (
      <div
        className="w-48 h-px bg-foreground rotate-[-30deg] origin-center"
        style={{ opacity }}
      />
    );
  }

  // Grid variant
  return (
    <div className="relative w-48 h-48" style={{ opacity }}>
      {[0, 1, 2, 3].map((i) => (
        <React.Fragment key={i}>
          <div
            className="absolute w-full h-px bg-foreground"
            style={{ top: `${i * 33.33}%` }}
          />
          <div
            className="absolute w-px h-full bg-foreground"
            style={{ left: `${i * 33.33}%` }}
          />
        </React.Fragment>
      ))}
    </div>
  );
};

/**
 * Preset dot pattern for backgrounds
 */
export const DotPattern: React.FC<{
  rows?: number;
  cols?: number;
  gap?: number;
  dotSize?: number;
  opacity?: number;
}> = ({
  rows = 4,
  cols = 4,
  gap = 24,
  dotSize = 4,
  opacity = 0.15,
}) => {
  return (
    <div
      className="grid"
      style={{
        gridTemplateColumns: `repeat(${cols}, ${dotSize}px)`,
        gridTemplateRows: `repeat(${rows}, ${dotSize}px)`,
        gap: `${gap}px`,
        opacity,
      }}
    >
      {Array.from({ length: rows * cols }).map((_, i) => (
        <div
          key={i}
          className="bg-foreground rounded-full"
          style={{ width: dotSize, height: dotSize }}
        />
      ))}
    </div>
  );
};

export default ParallaxContainer;
