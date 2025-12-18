'use client';

import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  /** Maximum distance the button can move toward cursor (px) */
  strength?: number;
  /** Magnetic field radius - how close cursor must be to trigger effect (px) */
  radius?: number;
  /** onClick handler */
  onClick?: () => void;
  /** Button type */
  type?: 'button' | 'submit' | 'reset';
  /** Disabled state */
  disabled?: boolean;
  /** Additional style prop */
  style?: React.CSSProperties;
}

/**
 * Spring configuration for smooth magnetic movement
 */
const SPRING_CONFIG = {
  stiffness: 150,
  damping: 15,
  mass: 0.1,
};

/**
 * MagneticButton Component
 *
 * Creates a button with magnetic cursor-following effect.
 * The button subtly moves toward the cursor when hovering near it,
 * creating an engaging micro-interaction.
 *
 * @example
 * ```tsx
 * <MagneticButton
 *   className="px-8 py-4 bg-accent text-white"
 *   onClick={() => console.log('clicked')}
 *   strength={8}
 * >
 *   Start Journey
 * </MagneticButton>
 * ```
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  strength = 8,
  radius = 100,
  onClick,
  type = 'button',
  disabled = false,
  style,
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  // Motion values for position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Apply spring physics for smooth movement
  const springX = useSpring(x, SPRING_CONFIG);
  const springY = useSpring(y, SPRING_CONFIG);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion || disabled) return;

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    // Calculate center of button
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate distance from cursor to center
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

    // Only apply effect within radius
    if (distance < radius) {
      // Calculate magnetic pull (stronger when closer to center)
      const pull = 1 - distance / radius;
      const moveX = (distanceX / radius) * strength * pull;
      const moveY = (distanceY / radius) * strength * pull;

      x.set(moveX);
      y.set(moveY);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset position on mouse leave
    x.set(0);
    y.set(0);
  };

  // If reduced motion, render without magnetic effect
  if (shouldReduceMotion) {
    return (
      <button
        ref={ref}
        type={type}
        className={className}
        onClick={onClick}
        disabled={disabled}
        style={{ ...style, cursor: disabled ? 'not-allowed' : 'pointer' }}
      >
        {children}
      </button>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        x: springX,
        y: springY,
        cursor: disabled ? 'not-allowed' : 'pointer',
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.15 }}
    >
      {children}
    </motion.button>
  );
};

/**
 * MagneticLink - Magnetic effect for link elements
 */
interface MagneticLinkProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  strength?: number;
  onClick?: () => void;
}

export const MagneticLink: React.FC<MagneticLinkProps> = ({
  children,
  href,
  className = '',
  strength = 6,
  onClick,
}) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING_CONFIG);
  const springY = useSpring(y, SPRING_CONFIG);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion) return;

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    const moveX = (distanceX / rect.width) * strength;
    const moveY = (distanceY / rect.height) * strength;

    x.set(moveX);
    y.set(moveY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (shouldReduceMotion) {
    return (
      <a
        ref={ref}
        href={href}
        className={className}
        onClick={onClick}
        style={{ cursor: 'pointer' }}
      >
        {children}
      </a>
    );
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      className={className}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: springX,
        y: springY,
        cursor: 'pointer',
      }}
    >
      {children}
    </motion.a>
  );
};

/**
 * MagneticWrapper - Wrap any element with magnetic effect
 */
interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  as?: React.ElementType;
}

export const MagneticWrapper: React.FC<MagneticWrapperProps> = ({
  children,
  className = '',
  strength = 8,
  as: Component = 'div',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, SPRING_CONFIG);
  const springY = useSpring(y, SPRING_CONFIG);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (shouldReduceMotion) return;

    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;

    const moveX = (distanceX / rect.width) * strength;
    const moveY = (distanceY / rect.height) * strength;

    x.set(moveX);
    y.set(moveY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  if (shouldReduceMotion) {
    return (
      <div ref={ref} className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        x: springX,
        y: springY,
      }}
    >
      {children}
    </motion.div>
  );
};

export default MagneticButton;
