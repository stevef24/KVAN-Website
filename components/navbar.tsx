"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { Theme } from "../types";

const NAV_ITEMS = [
  { label: "HORIZON", href: "#" },
  { label: "PHILOSOPHY", href: "#philosophy" },
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT", href: "#contact" },
];

interface NavbarProps {
  theme?: Theme;
  toggleTheme?: () => void;
  openBookingModal?: () => void;
}

export const Navbar = ({ theme = 'light', toggleTheme, openBookingModal }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Determine scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down & past threshold - hide navbar
        setVisible(false);
      } else {
        // Scrolling up - show navbar
        setVisible(true);
      }

      // Update scrolled state for background styling
      setScrolled(currentScrollY > 20);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Smooth scroll handler
  const handleSmoothScroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();

    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  }, []);

  return (
    <>
      <motion.nav
        className={cn(
          "fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 flex justify-between items-center pointer-events-none",
          "transition-all duration-300 ease-out-expo",
          scrolled
            ? "py-4 bg-background backdrop-blur-xl border-b border-border text-foreground shadow-sm"
            : "py-6 bg-background/95 backdrop-blur-md text-foreground"
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0
        }}
        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      >
        {/* Logo / Brand */}
        <div className="pointer-events-auto">
          <a
            href="#"
            className="flex flex-col group touch-target"
            aria-label="Keyvan Horizon Coach - Home"
          >
            <span className="text-xl font-bold tracking-tighter leading-none group-hover:opacity-70 transition-opacity duration-fast">
              KEYVAN
            </span>
            <span className="text-micro font-mono tracking-[0.2em] opacity-70 group-hover:tracking-[0.4em] transition-all duration-base">
              HORIZON COACH
            </span>
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 pointer-events-auto">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleSmoothScroll(e, item.href)}
              className="text-xs font-bold tracking-[0.2em] relative group overflow-hidden touch-target"
              style={{ cursor: 'pointer' }}
            >
              <span className="inline-block transition-transform duration-base ease-out-expo group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:transform-none">
                {item.label}
              </span>
              <span
                className="absolute left-0 top-0 inline-block transition-transform duration-base ease-out-expo translate-y-full group-hover:translate-y-0 motion-reduce:transition-none motion-reduce:transform-none"
                style={{ color: "#FF4D00" }}
                aria-hidden="true"
              >
                {item.label}
              </span>
            </a>
          ))}

          {/* Theme Toggle */}
          {toggleTheme && (
            <button
              onClick={toggleTheme}
              className="group w-10 h-10 flex items-center justify-center rounded-full hover:bg-foreground/10 transition-all duration-base touch-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              style={{ cursor: 'pointer' }}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 transition-transform duration-slow group-hover:rotate-45" />
              ) : (
                <Moon className="w-5 h-5 transition-transform duration-slow group-hover:-rotate-12" />
              )}
            </button>
          )}

          <button
            onClick={openBookingModal}
            className="group px-6 py-3 bg-accent text-white text-caption font-bold tracking-[0.2em] hover:bg-accent/90 hover:shadow-lg hover:shadow-accent/20 transition-all duration-base uppercase touch-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-[0.98] flex items-center gap-2"
            style={{ minHeight: '44px', cursor: 'pointer' }}
          >
            <Calendar className="w-3.5 h-3.5 transition-transform duration-base group-hover:rotate-6" />
            Book a Call
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="group md:hidden pointer-events-auto w-11 h-11 flex items-center justify-center rounded-full hover:bg-foreground/10 transition-all duration-base touch-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-95"
          onClick={() => setIsOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
          style={{ cursor: 'pointer' }}
        >
          <Menu className="w-6 h-6 transition-transform duration-base group-hover:scale-110" />
        </button>
      </motion.nav>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-[#0a0a0a] text-white flex flex-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.3,
              ease: [0.23, 1, 0.32, 1]
            }}
          >
            {/* Header Bar */}
            <motion.div
              className="flex justify-between items-center px-6 py-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* KEYVAN Brand */}
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tighter leading-none">
                  KEYVAN
                </span>
                <span className="text-micro font-mono tracking-[0.2em] opacity-70">
                  HORIZON COACH
                </span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-4">
                {/* Theme Toggle */}
                {toggleTheme && (
                  <button
                    onClick={toggleTheme}
                    className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition-colors duration-fast touch-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                    style={{ cursor: 'pointer' }}
                  >
                    {theme === 'dark' ? (
                      <Sun className="w-5 h-5 text-white" />
                    ) : (
                      <Moon className="w-5 h-5 text-white" />
                    )}
                  </button>
                )}

                {/* Close Button */}
                <button
                  className="group w-12 h-12 flex items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition-all duration-base touch-target focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 active:scale-95"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close navigation menu"
                  style={{ cursor: 'pointer' }}
                >
                  <X className="w-6 h-6 text-white transition-transform duration-base group-hover:rotate-90" />
                </button>
              </div>
            </motion.div>

            {/* Navigation Items */}
            <nav className="flex flex-col items-center justify-center gap-8 flex-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="text-5xl md:text-7xl font-display font-black tracking-tighter hover:opacity-70 transition-opacity duration-fast touch-target motion-reduce:transition-none"
                  style={{ cursor: 'pointer' }}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    delay: i * 0.05,
                    duration: 0.3,
                    ease: [0.23, 1, 0.32, 1]
                  }}
                  onClick={(e) => {
                    handleSmoothScroll(e, item.href);
                    setIsOpen(false);
                  }}
                >
                  {item.label}
                </motion.a>
              ))}

              {/* Book a Call CTA */}
              <motion.button
                className="mt-4 px-8 py-4 bg-accent text-white text-sm font-bold tracking-[0.2em] uppercase hover:bg-accent/90 transition-all duration-base touch-target flex items-center gap-3"
                style={{ cursor: 'pointer' }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: NAV_ITEMS.length * 0.05,
                  duration: 0.3,
                  ease: [0.23, 1, 0.32, 1]
                }}
                onClick={() => {
                  setIsOpen(false);
                  openBookingModal?.();
                }}
              >
                <Calendar className="w-4 h-4" />
                Book a Call
              </motion.button>
            </nav>

            {/* Footer Text */}
            <motion.div
              className="absolute bottom-12 left-0 w-full text-center opacity-30 text-xs font-mono tracking-widest"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 0.3, duration: 0.3 }}
            >
              EST. 2014 — PERSPECTIVE SHIFT
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
