import React, { useState, useEffect, useRef } from 'react';
import { Moon, Sun, Menu, X, Globe } from 'lucide-react';
import { Language, Theme, ContentStrings, View } from '../types';
import { Navbar } from './navbar';

interface LayoutProps {
  children: React.ReactNode;
  lang: Language;
  setLang: (l: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  content: ContentStrings;
  view: View;
  setView: (v: View) => void;
  openBookingModal?: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, lang, setLang, theme, toggleTheme, content, view, setView, openBookingModal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const isRTL = lang === 'fa';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show/Hide logic (Headroom)
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      // Backdrop appearance logic
      setIsScrolled(currentScrollY > 20);
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Minimal Header for Journey Mode
  if (view === 'journey') {
    return (
      <div dir={isRTL ? 'rtl' : 'ltr'} className="min-h-screen bg-background text-foreground font-sans transition-colors duration-500">
        <header className="fixed top-0 left-0 right-0 z-50 p-8 flex justify-between items-center mix-blend-difference text-accent-foreground">
             <button 
                onClick={() => setView('landing')}
                className="text-micro font-bold uppercase tracking-[0.3em] hover:opacity-50 transition-opacity"
             >
                ← BACK TO PORTAL
             </button>
             <div className="font-display font-black tracking-tighter uppercase text-xl">KEYVAN</div>
        </header>
        {children}
      </div>
    )
  }

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'} className={`min-h-screen flex flex-col transition-colors duration-500 font-sans selection:bg-accent selection:text-white`}>
      
      {/* New Swiss Design Navbar */}
      {view !== 'journey' && <Navbar theme={theme} toggleTheme={toggleTheme} openBookingModal={openBookingModal} />}

      {/* Mobile Menu Overlay - Handled by Navbar component now */}


      <main className="flex-grow">
        {children}
      </main>

      {/* Swiss Minimalist Footer - follows theme */}
      <footer className="py-16 px-6 md:px-12 bg-background border-t border-border">
        <div className="max-w-container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            {/* Brand & Copyright */}
            <div className="space-y-2">
              <p className="text-caption font-bold uppercase tracking-wide text-foreground">KEYVAN</p>
              <p className="text-micro text-foreground-subtle">{content.footer.rights}</p>
            </div>

            {/* Social Links */}
            <nav aria-label="Social links" className="flex flex-wrap gap-8">
              <a
                href="#"
                className="text-micro font-bold uppercase tracking-wide text-foreground-muted hover:text-accent transition-colors touch-target"
                aria-label="Instagram"
              >
                Instagram
              </a>
              <a
                href="#"
                className="text-micro font-bold uppercase tracking-wide text-foreground-muted hover:text-accent transition-colors touch-target"
                aria-label="LinkedIn"
              >
                LinkedIn
              </a>
              <a
                href="mailto:hello@keyvancoach.com"
                className="text-micro font-bold uppercase tracking-wide text-foreground-muted hover:text-accent transition-colors touch-target"
                aria-label="Email"
              >
                Email
              </a>
              <a
                href="#"
                className="text-micro font-bold uppercase tracking-wide text-foreground-subtle hover:text-accent transition-colors touch-target"
                aria-label="Privacy Policy"
              >
                Privacy
              </a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
};
