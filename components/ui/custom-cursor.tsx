'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';

/**
 * Cursor state types for context-aware cursor
 */
type CursorState = 'default' | 'hover' | 'text' | 'view' | 'hidden';

/**
 * Enhanced Custom Cursor Component
 *
 * Features:
 * - Context-aware states (default, hover, text, view)
 * - Smooth spring-based animation
 * - Respects prefers-reduced-motion
 * - Hidden on touch devices
 * - Magnetic interaction hint on buttons
 */
export const CustomCursor: React.FC = () => {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [cursorState, setCursorState] = useState<CursorState>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');

  // Motion values for cursor position
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Spring configuration - smooth but responsive
  const springConfig = { damping: 35, stiffness: 400, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Detect touch device and reduced motion preference
  useEffect(() => {
    const checkTouchDevice = () => {
      setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };

    const checkReducedMotion = () => {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setPrefersReducedMotion(mediaQuery.matches);
    };

    checkTouchDevice();
    checkReducedMotion();

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Handle cursor state changes based on hovered element
  const handleElementHover = useCallback((element: Element | null) => {
    if (!element) {
      setCursorState('default');
      setCursorLabel('');
      return;
    }

    // Check for data attributes first
    const label = element.getAttribute('data-cursor-label');
    const state = element.getAttribute('data-cursor');

    if (state === 'view') {
      setCursorState('view');
      setCursorLabel(label || 'View');
      return;
    }

    if (state === 'hidden') {
      setCursorState('hidden');
      return;
    }

    // Check element type
    const tagName = element.tagName.toLowerCase();
    const isInteractive =
      tagName === 'a' ||
      tagName === 'button' ||
      element.getAttribute('role') === 'button' ||
      element.closest('a') ||
      element.closest('button');

    const isTextInput =
      tagName === 'input' ||
      tagName === 'textarea' ||
      element.getAttribute('contenteditable') === 'true';

    const isImage =
      tagName === 'img' ||
      element.classList.contains('cursor-view');

    if (isTextInput) {
      setCursorState('text');
      setCursorLabel('');
    } else if (isImage) {
      setCursorState('view');
      setCursorLabel('View');
    } else if (isInteractive) {
      setCursorState('hover');
      setCursorLabel('');
    } else {
      setCursorState('default');
      setCursorLabel('');
    }
  }, []);

  // Mouse move and hover detection
  useEffect(() => {
    let hoveredElement: Element | null = null;

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      // Get element under cursor
      const element = document.elementFromPoint(e.clientX, e.clientY);
      if (element !== hoveredElement) {
        hoveredElement = element;
        handleElementHover(element);
      }
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [cursorX, cursorY, handleElementHover]);

  // Hide on touch devices or reduced motion
  if (isTouchDevice || prefersReducedMotion) {
    return null;
  }

  // Cursor size configurations
  const cursorConfig = {
    default: {
      dotScale: 1,
      ringScale: 1,
      ringOpacity: 0.5,
      dotOpacity: 1,
    },
    hover: {
      dotScale: 0.5,
      ringScale: 2,
      ringOpacity: 0.15,
      dotOpacity: 1,
    },
    text: {
      dotScale: 0.3,
      ringScale: 0,
      ringOpacity: 0,
      dotOpacity: 0.5,
    },
    view: {
      dotScale: 0,
      ringScale: 4,
      ringOpacity: 0.9,
      dotOpacity: 0,
    },
    hidden: {
      dotScale: 0,
      ringScale: 0,
      ringOpacity: 0,
      dotOpacity: 0,
    },
  };

  const config = cursorConfig[cursorState];

  return (
    <>
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: '#FF4D00',
        }}
        animate={{
          scale: config.dotScale,
          opacity: config.dotOpacity,
        }}
        transition={{
          duration: 0.25,
          ease: [0.23, 1, 0.32, 1],
        }}
      />

      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9998] flex items-center justify-center"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: config.ringScale,
          backgroundColor:
            cursorState === 'view'
              ? 'rgba(255, 77, 0, 0.9)'
              : cursorState === 'hover'
              ? 'rgba(255, 77, 0, 0.1)'
              : 'transparent',
          borderWidth: cursorState === 'view' || cursorState === 'hover' ? 0 : 1,
          borderColor: `rgba(255, 77, 0, ${config.ringOpacity})`,
        }}
        transition={{
          duration: 0.35,
          ease: [0.23, 1, 0.32, 1],
        }}
      >
        {/* Label for view state */}
        <AnimatePresence>
          {cursorState === 'view' && cursorLabel && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.2 }}
              className="text-white text-[8px] font-bold uppercase tracking-wider"
            >
              {cursorLabel}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Trailing dot for visual interest (subtle) */}
      <motion.div
        className="fixed top-0 left-0 w-1 h-1 rounded-full pointer-events-none z-[9997] opacity-30"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          backgroundColor: '#FF4D00',
        }}
        animate={{
          scale: cursorState === 'default' ? 1 : 0,
        }}
        transition={{
          duration: 0.3,
          ease: [0.23, 1, 0.32, 1],
        }}
      />
    </>
  );
};

export default CustomCursor;
