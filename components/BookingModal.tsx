"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Clock, Video, ArrowRight } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-foreground/80 backdrop-blur-sm z-[100]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 md:p-8 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-lg bg-background rounded-none shadow-2xl pointer-events-auto overflow-hidden"
              initial={{ scale: 0.95, y: 20, opacity: 0, filter: "blur(10px)" }}
              animate={{ scale: 1, y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ scale: 0.95, y: 20, opacity: 0, filter: "blur(10px)" }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex justify-between items-start p-6 md:p-8 border-b border-border">
                <div>
                  <span className="text-micro font-bold uppercase tracking-[0.2em] text-accent block mb-2">
                    Direct Booking
                  </span>
                  <h2 className="text-h2 md:text-display font-display font-black uppercase">
                    Book a Call
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-foreground/10 transition-colors touch-target"
                  aria-label="Close booking modal"
                  style={{ cursor: "pointer" }}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <p className="text-body-lg text-foreground-muted mb-8 font-serif italic">
                  Skip the journey and book a discovery call directly. We'll explore your challenges and see if we're the right fit.
                </p>

                {/* Call Details */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-4 text-body">
                    <div className="w-10 h-10 flex items-center justify-center bg-accent/10 text-accent">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold block">30 Minutes</span>
                      <span className="text-foreground-muted text-sm">Free discovery call</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-body">
                    <div className="w-10 h-10 flex items-center justify-center bg-accent/10 text-accent">
                      <Video className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold block">Video Call</span>
                      <span className="text-foreground-muted text-sm">Via Zoom or Google Meet</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-body">
                    <div className="w-10 h-10 flex items-center justify-center bg-accent/10 text-accent">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold block">Flexible Scheduling</span>
                      <span className="text-foreground-muted text-sm">Find a time that works for you</span>
                    </div>
                  </div>
                </div>

                {/* Calendly Placeholder - Replace with actual Calendly embed */}
                <div className="border-2 border-dashed border-border p-8 text-center mb-6 bg-surface">
                  <Calendar className="w-12 h-12 mx-auto mb-4 text-foreground-muted" />
                  <p className="text-body text-foreground-muted mb-2">
                    Calendly Integration
                  </p>
                  <p className="text-sm text-foreground-subtle">
                    Your Calendly scheduler will appear here
                  </p>
                </div>

                {/* CTA Button - This will trigger Calendly popup in production */}
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-accent text-white py-4 px-6 font-bold text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-accent/90 transition-colors group min-h-[48px]"
                  style={{ cursor: "pointer" }}
                >
                  Schedule Your Call
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>

              {/* Footer Note */}
              <div className="px-6 md:px-8 pb-6 md:pb-8">
                <p className="text-micro text-foreground-subtle text-center">
                  Prefer a guided experience?{" "}
                  <button
                    onClick={onClose}
                    className="text-accent hover:underline font-bold"
                    style={{ cursor: "pointer" }}
                  >
                    Start the Journey instead
                  </button>
                </p>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
