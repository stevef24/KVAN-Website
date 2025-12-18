import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Journey } from './components/ui/Journey';
import { CustomCursor } from './components/ui/custom-cursor';
import { Reveal } from './components/Reveal';
import { BookingModal } from './components/BookingModal';
import { Language, Theme, View } from './types';
import { CONTENT } from './constants';
import { Send, ArrowRight, Calendar } from 'lucide-react';
// New luxury components
import { ParallaxContainer, GradientOrb, GeometricLines, DotPattern } from './components/ui/ParallaxContainer';
import { HeroTitle, HeroSubtitle } from './components/ui/HeroTitle';
import { MagneticButton } from './components/ui/MagneticButton';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [theme, setTheme] = useState<Theme>('light');
  const [view, setView] = useState<View>('landing');
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const content = CONTENT[lang];

  // Theme setup - respect system preference
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const openBookingModal = () => setIsBookingOpen(true);
  const closeBookingModal = () => setIsBookingOpen(false);

  return (
    <Layout lang={lang} setLang={setLang} theme={theme} toggleTheme={toggleTheme} content={content} view={view} setView={setView} openBookingModal={openBookingModal}>
      <CustomCursor />
      <BookingModal isOpen={isBookingOpen} onClose={closeBookingModal} />

      {view === 'journey' ? (
        <Journey lang={lang} onReturn={() => setView('landing')} />
      ) : (
        <main id="main-content">
          {/* ============================================
              HERO SECTION
              Bold & Cinematic - Award-winning quality
              Multi-layer parallax with luxury animations
              ============================================ */}
          <ParallaxContainer
            className="min-h-[100svh] flex flex-col justify-center px-6 md:px-12 bg-background text-foreground"
            layers={[
              // Gradient orb - slow parallax
              {
                id: 'gradient-orb-1',
                element: <GradientOrb color="accent" size="xl" blur="xl" />,
                speed: 0.1,
                offset: { x: '65%', y: '20%' },
                zIndex: 0,
              },
              // Secondary gradient orb - positioned higher to avoid cutoff
              {
                id: 'gradient-orb-2',
                element: <GradientOrb color="secondary" size="lg" blur="lg" />,
                speed: 0.15,
                offset: { x: '-5%', y: '35%' },
                zIndex: 0,
                className: 'opacity-40',
              },
              // Geometric lines - medium parallax
              {
                id: 'geometric-cross',
                element: <GeometricLines variant="cross" opacity={0.08} />,
                speed: 0.25,
                offset: { x: '80%', y: '40%' },
                zIndex: 1,
                className: 'hidden lg:block',
              },
              // Diagonal line
              {
                id: 'diagonal-line',
                element: <GeometricLines variant="diagonal" opacity={0.06} />,
                speed: 0.35,
                offset: { x: '70%', y: '75%' },
                zIndex: 1,
                className: 'hidden md:block',
              },
              // Dot pattern - faster parallax
              {
                id: 'dot-pattern',
                element: <DotPattern rows={3} cols={3} gap={32} dotSize={3} opacity={0.1} />,
                speed: 0.4,
                offset: { x: '10%', y: '25%' },
                zIndex: 1,
                className: 'hidden lg:block',
              },
              // Corner L-shapes (static accents)
              {
                id: 'corner-top-right',
                element: (
                  <div className="relative">
                    <div className="w-24 md:w-40 lg:w-56 h-px bg-foreground/15" />
                    <div className="absolute top-0 left-0 w-px h-24 md:h-40 lg:h-56 bg-foreground/15" />
                  </div>
                ),
                speed: 0.05,
                offset: { x: '88%', y: '10%' },
                zIndex: 1,
              },
              {
                id: 'corner-bottom-left',
                element: (
                  <div className="relative">
                    <div className="w-24 md:w-40 lg:w-56 h-px bg-foreground/15" />
                    <div className="absolute top-0 right-0 w-px h-24 md:h-40 lg:h-56 bg-foreground/15" />
                  </div>
                ),
                speed: 0.05,
                offset: { x: '6%', y: '85%' },
                zIndex: 1,
              },
            ]}
          >
            <section className="relative z-10">
              <div className="max-w-container mx-auto w-full pt-24 md:pt-32 lg:pt-40">
                {/* MASSIVE HERO TEXT with character animation */}
                <HeroTitle
                  line1={content.sections.hero.title1}
                  line2={content.sections.hero.title2}
                  delay={200}
                  charStagger={35}
                  className="mb-6 md:mb-12"
                />

                {/* Subtitle and CTAs */}
                <div className="flex flex-col gap-8 md:gap-12 mt-8 md:mt-12">
                  <HeroSubtitle delay={900} className="max-w-2xl">
                    <p className="text-lg md:text-h3 lg:text-h2 font-serif italic font-light leading-relaxed text-foreground-muted">
                      {content.sections.hero.subtitle}
                    </p>
                  </HeroSubtitle>

                  {/* Dual CTA Buttons with magnetic effect */}
                  <Reveal variant="blur-scale" delay={1200}>
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                      {/* Primary: Start Journey */}
                      <MagneticButton
                        onClick={() => setView('journey')}
                        className="group px-8 py-5 bg-accent text-white font-bold text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20 transition-all duration-slow"
                        strength={6}
                      >
                        {content.sections.hero.cta}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-slow" />
                      </MagneticButton>

                      {/* Secondary: Book Directly */}
                      <MagneticButton
                        onClick={openBookingModal}
                        className="group px-8 py-5 bg-transparent border border-border-strong text-foreground font-bold text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-slow"
                        strength={6}
                      >
                        <Calendar className="w-4 h-4 transition-transform duration-slow group-hover:rotate-6" />
                        Book a Call
                      </MagneticButton>
                    </div>
                  </Reveal>
                </div>
              </div>

            </section>
          </ParallaxContainer>

          {/* ============================================
              PHILOSOPHY SECTION - Editorial Luxury
              Refined animations with hover micro-interactions
              ============================================ */}
          <section id="philosophy" className="section-spacing px-6 md:px-12 bg-background relative overflow-hidden">
            {/* Subtle background accent */}
            <div className="absolute top-1/2 right-0 w-[40vw] h-[40vw] rounded-full bg-accent/[0.02] blur-[100px] pointer-events-none" />

            <div className="max-w-container mx-auto relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                {/* Left Column - Title */}
                <div className="lg:col-span-4 lg:sticky lg:top-32 lg:self-start">
                  <Reveal variant="slide-up">
                    <span className="text-micro font-bold uppercase tracking-[0.2em] text-foreground-subtle mb-6 block">{content.nav.philosophy}</span>
                    <h2 className="text-display font-display font-extrabold uppercase leading-none text-foreground">
                      {content.sections.philosophy.title.split(' ').map((word, i) => (
                        <span key={i} className={i > 0 ? 'text-accent block' : 'block'}>
                          {word}
                        </span>
                      ))}
                    </h2>
                  </Reveal>
                </div>

                {/* Right Column - Content */}
                <div className="lg:col-span-8">
                  {/* Quote with animated quotation marks - refined sizing */}
                  <Reveal variant="line-by-line" delay={100}>
                    <blockquote className="relative text-h2 md:text-h1 font-serif italic font-light leading-snug mb-16 text-foreground-muted">
                      {/* Decorative quotation mark - larger, more subtle */}
                      <span className="absolute -left-6 md:-left-12 -top-8 text-[6rem] md:text-[10rem] text-accent/10 font-serif select-none leading-none" aria-hidden="true">
                        "
                      </span>
                      {content.sections.philosophy.quote}
                      <span className="text-[3rem] md:text-[5rem] text-accent/10 font-serif select-none leading-none align-bottom ml-1" aria-hidden="true">"</span>
                    </blockquote>
                  </Reveal>

                  {/* Animated divider line */}
                  <Reveal variant="horizontal-expand" delay={200} className="mb-12">
                    <div className="h-px bg-accent/30 origin-left" />
                  </Reveal>

                  {/* Pillars Grid with enhanced hover */}
                  <Reveal variant="stagger-children" delay={300} width="100%">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      {content.sections.philosophy.pillars.map((pillar, i) => (
                        <div
                          key={i}
                          className="group relative pt-6 cursor-default"
                        >
                          {/* Animated border top */}
                          <div className="absolute top-0 left-0 w-full h-px bg-border" />
                          <div className="absolute top-0 left-0 h-px bg-accent transition-all duration-[600ms] ease-luxury w-0 group-hover:w-full" />

                          {/* Content with subtle lift */}
                          <div className="transition-transform duration-slow ease-luxury group-hover:-translate-y-1">
                            <span className="text-micro font-bold uppercase tracking-[0.2em] text-foreground-subtle mb-3 block transition-colors duration-slow group-hover:text-accent">
                              0{i + 1}
                            </span>
                            <h3 className="text-caption font-bold uppercase tracking-wide mb-3 text-foreground group-hover:text-accent transition-colors duration-slow">
                              {pillar.title}
                            </h3>
                            <p className="text-body text-foreground-muted leading-relaxed transition-colors duration-slow group-hover:text-foreground">
                              {pillar.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================
              TESTIMONIALS SECTION - Premium Social Proof
              Line-by-line reveals with accent animations
              ============================================ */}
          <section id="testimonials" className="section-spacing px-6 md:px-12 bg-surface relative overflow-hidden">
            {/* Subtle grain texture */}
            <div className="absolute inset-0 grain pointer-events-none opacity-50" />

            <div className="max-w-container mx-auto relative">
              {/* Section header with animated line */}
              <Reveal variant="fade-up">
                <div className="flex items-center gap-4 mb-16">
                  <span className="label text-accent">TESTIMONIALS</span>
                  <Reveal variant="horizontal-expand" delay={200} className="flex-1">
                    <div className="h-px bg-border origin-left" />
                  </Reveal>
                </div>
              </Reveal>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Featured Testimonial */}
                <div className="lg:col-span-7">
                  <Reveal variant="line-by-line" delay={100}>
                    <blockquote className="relative text-h2 md:text-display font-serif italic leading-tight mb-8">
                      <span className="absolute -left-4 md:-left-8 -top-2 text-display text-accent/15 font-serif select-none" aria-hidden="true">"</span>
                      {content.sections.testimonials.items[0].quote}
                      <span className="text-accent/15 font-serif select-none" aria-hidden="true">"</span>
                    </blockquote>
                  </Reveal>

                  {/* Author with animated accent line */}
                  <Reveal variant="slide-up" delay={400}>
                    <div className="flex items-center gap-4">
                      <Reveal variant="horizontal-expand" delay={500}>
                        <div className="w-12 h-px bg-accent origin-left" />
                      </Reveal>
                      <div>
                        <p className="text-caption font-bold uppercase tracking-wide">
                          {content.sections.testimonials.items[0].author}
                        </p>
                        <p className="text-micro uppercase tracking-wide text-foreground-subtle">
                          {content.sections.testimonials.items[0].role}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Supporting Testimonials */}
                <div className="lg:col-span-5 flex flex-col justify-center gap-12 lg:border-l lg:border-border lg:pl-12">
                  {content.sections.testimonials.items.slice(1).map((item, i) => (
                    <Reveal key={i} variant="slide-up" delay={300 + i * 150}>
                      <div className="group cursor-default">
                        <blockquote className="text-body-lg font-serif italic text-foreground-muted mb-4 transition-all duration-slow group-hover:text-foreground group-hover:translate-x-1">
                          "{item.quote}"
                        </blockquote>
                        <div className="flex items-center gap-3 transition-transform duration-slow group-hover:translate-x-1">
                          <div className="w-0 h-px bg-accent transition-all duration-[600ms] ease-luxury group-hover:w-8" />
                          <p className="text-micro font-bold uppercase tracking-wide transition-colors duration-slow group-hover:text-accent">
                            {item.author} <span className="text-foreground-subtle font-normal transition-colors duration-slow group-hover:text-foreground-muted">/ {item.role}</span>
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ============================================
              ABOUT SECTION - Personal Connection
              Image reveal with clip-path + parallax hint
              ============================================ */}
          <section id="about" className="section-spacing px-6 md:px-12 bg-background relative overflow-hidden">
            {/* Subtle background gradient */}
            <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] rounded-full bg-secondary/[0.02] blur-[120px] pointer-events-none" />

            <div className="max-w-container mx-auto relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                {/* Content */}
                <div className="lg:col-span-6 order-2 lg:order-1">
                  <Reveal variant="slide-up">
                    <span className="label mb-6 block text-accent">{content.nav.about}</span>
                    <h2 className="text-display-xl font-display font-extrabold uppercase mb-8">
                      {content.sections.about.title}
                    </h2>
                  </Reveal>

                  <Reveal variant="line-by-line" delay={150}>
                    <div className="space-y-6">
                      <p className="text-h3 font-serif font-light leading-relaxed text-foreground-muted">
                        {content.sections.about.content.split('. ')[0]}.
                      </p>
                      <p className="text-body-lg text-foreground-subtle leading-relaxed">
                        {content.sections.about.content.split('. ').slice(1).join('. ')}
                      </p>
                    </div>
                  </Reveal>

                  {/* Stats with animated accent lines */}
                  <Reveal variant="stagger-children" delay={400} width="100%">
                    <div className="mt-12 flex gap-12">
                      <div className="group cursor-default">
                        <div className="flex items-center gap-3 mb-2 transition-transform duration-slow group-hover:translate-x-1">
                          <div className="w-0 h-px bg-accent transition-all duration-[600ms] ease-luxury group-hover:w-6" />
                          <span className="label transition-colors duration-slow group-hover:text-accent">Focus</span>
                        </div>
                        <p className="text-caption font-bold uppercase tracking-wide group-hover:text-accent transition-all duration-slow group-hover:tracking-[0.15em]">
                          Embodied Truth
                        </p>
                      </div>
                      <div className="group cursor-default">
                        <div className="flex items-center gap-3 mb-2 transition-transform duration-slow group-hover:translate-x-1">
                          <div className="w-0 h-px bg-accent transition-all duration-[600ms] ease-luxury group-hover:w-6" />
                          <span className="label transition-colors duration-slow group-hover:text-accent">Origin</span>
                        </div>
                        <p className="text-caption font-bold uppercase tracking-wide group-hover:text-accent transition-all duration-slow group-hover:tracking-[0.15em]">
                          Nomadic Roots
                        </p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Image - Clip-path reveal with hover effect */}
                <div className="lg:col-span-6 order-1 lg:order-2">
                  <Reveal variant="clip-bottom" delay={100}>
                    <div className="relative w-full aspect-[3/4] max-h-[500px] overflow-hidden group">
                      {/* IMAGE PLACEHOLDER - Replace with Keyvan's actual photo */}
                      <div className="w-full h-full bg-surface border-2 border-dashed border-accent/30 flex flex-col items-center justify-center">
                        <div className="text-center p-8">
                          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-accent/10 flex items-center justify-center">
                            <svg className="w-12 h-12 text-accent/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                          </div>
                          <p className="text-micro uppercase tracking-[0.2em] text-accent mb-2">Image Placeholder</p>
                          <p className="text-caption text-foreground-muted">Keyvan's Portrait Photo</p>
                          <p className="text-micro text-foreground-subtle mt-2">Aspect Ratio: 3:4</p>
                        </div>
                      </div>
                      {/* Subtle overlay on hover */}
                      <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-luxury pointer-events-none" />
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================
              CTA SECTION - Conversion Focus
              Magnetic cards with staggered animations
              ============================================ */}
          <section id="booking" className="section-spacing px-6 md:px-12 bg-background relative">
            {/* Accent gradient */}
            <div className="absolute top-0 right-0 w-[30vw] h-[30vw] rounded-full bg-accent/[0.03] blur-[100px] pointer-events-none" />

            <div className="max-w-container mx-auto relative">
              {/* Left-aligned header */}
              <div className="max-w-xl mb-16 md:mb-20">
                <Reveal variant="fade-up">
                  <span className="label mb-6 block text-accent">THE OPPORTUNITY</span>
                </Reveal>

                <Reveal variant="blur-scale" delay={100}>
                  <h2 className="text-display-xl font-display font-extrabold uppercase mb-6">
                    {content.sections.booking.title.split(' ')[0]}{' '}
                    <span className="font-serif italic font-light normal-case text-accent">
                      {content.sections.booking.title.split(' ').slice(1).join(' ')}
                    </span>
                  </h2>
                </Reveal>

                <Reveal variant="slide-up" delay={200}>
                  <p className="text-body-lg text-foreground-muted font-serif italic leading-relaxed">
                    {content.sections.booking.desc}
                  </p>
                </Reveal>
              </div>

              {/* Dual Path Cards - perfectly aligned with synchronized timing */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
                {/* Option 1: Take the Journey - Primary/Recommended */}
                <Reveal variant="slide-up" delay={200}>
                  <div className="group relative cursor-pointer" onClick={() => setView('journey')}>
                    {/* Animated border top */}
                    <div className="absolute top-0 left-0 w-full h-px bg-border" />
                    <div className="absolute top-0 left-0 h-px bg-accent transition-all duration-[600ms] ease-luxury w-0 group-hover:w-full" />

                    {/* Content with subtle lift */}
                    <div className="pt-8 transition-transform duration-slow ease-luxury group-hover:-translate-y-1">
                      {/* Visual indicator for recommended option */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="w-2 h-2 rounded-full bg-accent" />
                        <span className="text-micro uppercase tracking-[0.2em] text-accent transition-all duration-slow group-hover:tracking-[0.25em]">01 — Recommended</span>
                      </div>
                      <h3 className="text-h1 font-display font-bold mb-4 group-hover:text-accent transition-colors duration-slow">
                        Take the Journey
                      </h3>
                      <p className="text-body text-foreground-muted mb-8 leading-relaxed max-w-md transition-colors duration-slow group-hover:text-foreground">
                        A guided experience that helps me understand your unique situation and needs.
                      </p>
                      <MagneticButton
                        onClick={() => setView('journey')}
                        className="group/btn inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] hover:text-accent transition-colors duration-slow"
                        strength={4}
                      >
                        Start Journey
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-slow" />
                      </MagneticButton>
                    </div>
                  </div>
                </Reveal>

                {/* Option 2: Book Directly - Secondary */}
                <Reveal variant="slide-up" delay={300}>
                  <div className="group relative cursor-pointer" onClick={openBookingModal}>
                    {/* Animated border top */}
                    <div className="absolute top-0 left-0 w-full h-px bg-border" />
                    <div className="absolute top-0 left-0 h-px bg-accent transition-all duration-[600ms] ease-luxury w-0 group-hover:w-full" />

                    {/* Content with subtle lift */}
                    <div className="pt-8 transition-transform duration-slow ease-luxury group-hover:-translate-y-1">
                      {/* Matching structure with primary card */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="w-2 h-2 rounded-full bg-foreground-subtle group-hover:bg-accent transition-colors duration-slow" />
                        <span className="text-micro uppercase tracking-[0.2em] text-foreground-subtle transition-all duration-slow group-hover:text-accent group-hover:tracking-[0.25em]">02 — Quick Option</span>
                      </div>
                      <h3 className="text-h1 font-display font-bold mb-4 group-hover:text-accent transition-colors duration-slow">
                        Book Directly
                      </h3>
                      <p className="text-body text-foreground-muted mb-8 leading-relaxed max-w-md transition-colors duration-slow group-hover:text-foreground">
                        Skip the journey and schedule a discovery call with me right now.
                      </p>
                      <MagneticButton
                        onClick={openBookingModal}
                        className="group/btn inline-flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] hover:text-accent transition-colors duration-slow"
                        strength={4}
                      >
                        <Calendar className="w-4 h-4 transition-transform duration-slow group-hover/btn:rotate-12" />
                        Book a Call
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform duration-slow" />
                      </MagneticButton>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </section>

          {/* ============================================
              CONTACT SECTION - Trust & Accessibility
              Enhanced form with animated focus states
              ============================================ */}
          <section id="contact" className="section-spacing px-6 md:px-12 bg-surface relative overflow-hidden">
            {/* Grain texture */}
            <div className="absolute inset-0 grain pointer-events-none opacity-30" />

            <div className="max-w-container mx-auto relative">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Contact Info */}
                <div className="lg:col-span-4">
                  <Reveal variant="slide-up">
                    <span className="label text-accent mb-8 block">CONTACT</span>
                    <div className="space-y-8">
                      <div className="group cursor-pointer">
                        <div className="flex items-center gap-3 mb-2 transition-transform duration-slow group-hover:translate-x-1">
                          <div className="w-0 h-px bg-accent transition-all duration-[600ms] ease-luxury group-hover:w-6" />
                          <span className="label transition-colors duration-slow group-hover:text-accent">Email</span>
                        </div>
                        <a
                          href="mailto:hello@keyvancoach.com"
                          className="text-h3 font-serif italic hover:text-accent transition-all duration-slow hover:translate-x-1 inline-block"
                        >
                          hello@keyvancoach.com
                        </a>
                      </div>
                      <div className="group">
                        <div className="flex items-center gap-3 mb-2 transition-transform duration-slow group-hover:translate-x-1">
                          <div className="w-0 h-px bg-accent transition-all duration-[600ms] ease-luxury group-hover:w-6" />
                          <span className="label transition-colors duration-slow group-hover:text-accent">Direct</span>
                        </div>
                        <p className="text-h3 font-serif italic transition-colors duration-slow group-hover:text-foreground-muted">+1 (555) 000-0000</p>
                      </div>
                    </div>
                  </Reveal>
                </div>

                {/* Contact Form with enhanced animations */}
                <div className="lg:col-span-8">
                  <Reveal variant="stagger-children" delay={100} width="100%">
                    <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Name Field */}
                        <div className="group relative">
                          <label htmlFor="name" className="label mb-2 block transition-colors duration-slow group-focus-within:text-accent">
                            01. Name
                          </label>
                          <div className="relative">
                            <input
                              type="text"
                              id="name"
                              name="name"
                              placeholder={content.sections.contact.namePlaceholder}
                              className="input-field peer"
                              required
                            />
                            {/* Animated underline */}
                            <div className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-slow peer-focus:w-full" />
                          </div>
                        </div>

                        {/* Email Field */}
                        <div className="group relative">
                          <label htmlFor="email" className="label mb-2 block transition-colors duration-slow group-focus-within:text-accent">
                            02. Email
                          </label>
                          <div className="relative">
                            <input
                              type="email"
                              id="email"
                              name="email"
                              placeholder={content.sections.contact.emailPlaceholder}
                              className="input-field peer"
                              required
                            />
                            {/* Animated underline */}
                            <div className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-slow peer-focus:w-full" />
                          </div>
                        </div>
                      </div>

                      {/* Message Field */}
                      <div className="group relative">
                        <label htmlFor="message" className="label mb-2 block transition-colors duration-slow group-focus-within:text-accent">
                          03. Message
                        </label>
                        <div className="relative">
                          <textarea
                            id="message"
                            name="message"
                            rows={3}
                            placeholder={content.sections.contact.messagePlaceholder}
                            className="input-field resize-none peer"
                            required
                          />
                          {/* Animated underline */}
                          <div className="absolute bottom-0 left-0 w-0 h-px bg-accent transition-all duration-slow peer-focus:w-full" />
                        </div>
                      </div>

                      <MagneticButton
                        type="submit"
                        className="btn-minimal-filled group hover:shadow-lg hover:shadow-accent/20"
                        strength={6}
                      >
                        {content.sections.contact.submitButton}
                        <Send className="w-4 h-4 transition-all duration-slow group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:rotate-[-15deg]" />
                      </MagneticButton>
                    </form>
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}
    </Layout>
  );
};

export default App;
