/**
 * ScrollEffectsDemo Component
 *
 * Demonstration of ScrollPath and ScrollProgress components
 * showing various usage patterns and configurations.
 *
 * This file serves as both a visual demo and implementation reference.
 */

import { useState, useRef } from 'react';
import { ScrollProgress, ScrollProgressCircular, useScrollDirection } from './ScrollProgress';
import { ScrollPath, useScrollPathProgress } from './ui/ScrollPath';
import { motion, useTransform } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export function ScrollEffectsDemo() {
  const [showProgress, setShowProgress] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollDirection = useScrollDirection();

  // Custom scroll animation using the hook
  const scrollProgress = useScrollPathProgress(sectionRef);
  const opacity = useTransform(scrollProgress, [0, 0.5, 1], [0, 1, 0]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* Fixed scroll progress bar at top */}
      <ScrollProgress show={showProgress} />

      {/* Demo content sections */}
      <section className="section-spacing container-main">
        <div className="max-w-content mx-auto space-y-12">
          <div>
            <h2 className="text-h1 font-display mb-4">Scroll Effects Demo</h2>
            <p className="text-body-lg text-foreground-muted">
              Scroll down to see the various scroll-based animations in action.
            </p>
          </div>

          {/* Toggle button */}
          <button
            onClick={() => setShowProgress(!showProgress)}
            className="btn-outline px-6 py-3"
            style={{ cursor: 'pointer' }}
          >
            {showProgress ? 'Hide' : 'Show'} Progress Bar
          </button>
        </div>
      </section>

      {/* ScrollPath with preset curve */}
      <section className="section-spacing bg-surface">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label mb-4 block">ScrollPath - Curve Preset</span>
              <h3 className="text-h2 font-display mb-4">
                Animated SVG Paths
              </h3>
              <p className="text-body text-foreground-muted">
                Watch the orange path draw itself as you scroll through this section.
                Uses stroke-dasharray animation for smooth, performant rendering.
              </p>
            </div>

            {/* ScrollPath component */}
            <div className="h-[400px] relative">
              <ScrollPath
                preset="curve"
                color="var(--accent)"
                strokeWidth={3}
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ScrollPath with wave preset */}
      <section className="section-spacing">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="h-[300px] relative">
              <ScrollPath
                preset="wave"
                color="#2A0E64"
                strokeWidth={2}
                className="absolute inset-0"
              />
            </div>

            <div>
              <span className="label mb-4 block">ScrollPath - Wave Preset</span>
              <h3 className="text-h2 font-display mb-4">
                Multiple Presets
              </h3>
              <p className="text-body text-foreground-muted">
                Choose from multiple preset paths: curve, wave, line, s_curve, or spiral.
                Each optimized for different visual effects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom scroll animation with hook */}
      <section ref={sectionRef} className="section-spacing bg-surface">
        <div className="container-main">
          <motion.div
            style={{ opacity }}
            className="max-w-content mx-auto text-center"
          >
            <span className="label mb-4 block">useScrollPathProgress Hook</span>
            <h3 className="text-h2 font-display mb-4">
              Custom Scroll Animations
            </h3>
            <p className="text-body text-foreground-muted">
              This text fades in and out based on scroll position within this section.
              Build your own scroll-driven animations using the useScrollPathProgress hook.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Custom path example */}
      <section className="section-spacing">
        <div className="container-main">
          <div className="max-w-content mx-auto">
            <span className="label mb-4 block">Custom Path</span>
            <h3 className="text-h2 font-display mb-6">
              Your Own SVG Paths
            </h3>

            <div className="h-[200px] relative mb-8">
              <ScrollPath
                path="M 10 90 Q 30 10, 50 50 T 90 10"
                color="var(--accent)"
                strokeWidth={3}
              />
            </div>

            <p className="text-body text-foreground-muted">
              Pass any custom SVG path data to create unique scroll animations.
              Perfect for section dividers, decorative elements, or journey maps.
            </p>
          </div>
        </div>
      </section>

      {/* Spacer for demonstration */}
      <section className="section-spacing bg-surface">
        <div className="container-main">
          <div className="max-w-content mx-auto text-center">
            <h3 className="text-h2 font-display mb-4">
              Keep Scrolling
            </h3>
            <p className="text-body text-foreground-muted">
              Notice the progress bar at the top and the circular indicator in the bottom right.
            </p>
          </div>
        </div>
      </section>

      {/* More content for scrolling */}
      <section className="section-spacing">
        <div className="container-main">
          <div className="max-w-content mx-auto space-y-8">
            <div>
              <span className="label mb-4 block">Performance</span>
              <h3 className="text-h2 font-display mb-4">
                Optimized for Production
              </h3>
              <p className="text-body text-foreground-muted mb-4">
                Both components use hardware-accelerated transforms for smooth 60fps animations.
                No layout reflows or expensive calculations during scroll.
              </p>
            </div>

            <div>
              <span className="label mb-4 block">Accessibility</span>
              <h3 className="text-h2 font-display mb-4">
                Respects User Preferences
              </h3>
              <p className="text-body text-foreground-muted">
                Automatically respects prefers-reduced-motion settings.
                All animations are hidden from screen readers with proper ARIA attributes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Circular scroll progress with scroll-to-top */}
      <ScrollProgressCircular
        size={56}
        strokeWidth={3}
        color="var(--accent)"
        className="fixed bottom-8 right-8 opacity-80 hover:opacity-100 transition-opacity"
        show={scrollDirection === 'down'}
      >
        <button
          onClick={scrollToTop}
          className="w-full h-full flex items-center justify-center bg-surface-elevated rounded-full shadow-lg hover:shadow-xl transition-shadow"
          style={{ cursor: 'pointer' }}
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5 text-accent" />
        </button>
      </ScrollProgressCircular>
    </div>
  );
}

/**
 * Usage Examples:
 *
 * 1. Basic Progress Bar:
 * ```tsx
 * import { ScrollProgress } from '@/components/ScrollProgress';
 *
 * function App() {
 *   return (
 *     <>
 *       <ScrollProgress />
 *       <main>{content}</main>
 *     </>
 *   );
 * }
 * ```
 *
 * 2. Animated Section Divider:
 * ```tsx
 * import { ScrollPath } from '@/components/ui/ScrollPath';
 *
 * function Section() {
 *   return (
 *     <section>
 *       <div className="h-32 my-12">
 *         <ScrollPath preset="wave" color="var(--accent)" />
 *       </div>
 *     </section>
 *   );
 * }
 * ```
 *
 * 3. Conditional Progress Bar:
 * ```tsx
 * import { ScrollProgress, useScrollDirection } from '@/components/ScrollProgress';
 *
 * function App() {
 *   const scrollDirection = useScrollDirection();
 *
 *   return (
 *     <>
 *       <ScrollProgress show={scrollDirection === 'down'} />
 *       <main>{content}</main>
 *     </>
 *   );
 * }
 * ```
 *
 * 4. Custom Scroll Animation:
 * ```tsx
 * import { useScrollPathProgress } from '@/components/ui/ScrollPath';
 * import { useTransform } from 'framer-motion';
 *
 * function AnimatedSection() {
 *   const sectionRef = useRef(null);
 *   const progress = useScrollPathProgress(sectionRef);
 *   const scale = useTransform(progress, [0, 1], [0.8, 1]);
 *
 *   return (
 *     <motion.section ref={sectionRef} style={{ scale }}>
 *       {content}
 *     </motion.section>
 *   );
 * }
 * ```
 */
