import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { ASSETS } from '../constants';
import { linkTo, navigate } from '../src/agent/router';

interface NavbarProps {
  isOwnerView: boolean;
  onToggleView: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isOwnerView, onToggleView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [isMobileLegalOpen, setIsMobileLegalOpen] = useState(false);
  const legalMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      const shouldBeScrolled = window.scrollY > 16;
      setIsScrolled((prev) => (prev !== shouldBeScrolled ? shouldBeScrolled : prev));
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close desktop Legal dropdown on outside click or Escape
  useEffect(() => {
    if (!isLegalOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (legalMenuRef.current && !legalMenuRef.current.contains(e.target as Node)) {
        setIsLegalOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLegalOpen(false);
    };
    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLegalOpen]);

  // Lock background scroll while the mobile drawer is open
  useEffect(() => {
    if (!isMobileMenuOpen) {
      document.body.style.overflow = '';
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = useCallback((targetId: string) => {
    const element = document.getElementById(targetId);
    if (!element) {
      if (targetId === 'agents') {
        navigate('/agents');
      }
      return;
    }
    const top = element.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    closeMobile = false
  ) => {
    e.preventDefault();
    setIsLegalOpen(false);
    if (closeMobile) {
      setIsMobileMenuOpen(false);
      document.body.style.overflow = '';
      window.setTimeout(() => scrollToSection(targetId), 80);
    } else {
      scrollToSection(targetId);
    }
  };

  const scrollToTop = () => {
    setIsLegalOpen(false);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          isScrolled || isMobileMenuOpen
            ? 'bg-[#0A0F0D]/95 backdrop-blur-md border-b border-[#1E2C25]'
            : 'bg-[#0A0F0D]/80 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-6 h-20">
            {/* Zone 1: Brand Wordmark */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] rounded-lg"
            >
              <img
                src={ASSETS.LOGO}
                alt="PitchLink"
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Pitch<span className="text-[#22C55E]">Link</span>
              </span>
            </a>

            {/* Zone 2: Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-7 text-xs lg:text-sm font-medium text-[#B6C4BD]">
              <a
                href="#features"
                onClick={(e) => handleNavClick(e, 'features')}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                onClick={(e) => handleNavClick(e, 'how-it-works')}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                How It Works
              </a>
              <a
                href="#showcase"
                onClick={(e) => handleNavClick(e, 'showcase')}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Venues
              </a>
              <a
                href="#reviews"
                onClick={(e) => handleNavClick(e, 'reviews')}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Reviews
              </a>
              <a
                href="#agents"
                onClick={(e) => handleNavClick(e, 'agents')}
                className="hover:text-[#22C55E] transition-colors whitespace-nowrap shrink-0"
              >
                Become an Agent
              </a>

              {/* Click-to-toggle Legal Dropdown */}
              <div ref={legalMenuRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={isLegalOpen}
                  onClick={() => setIsLegalOpen((prev) => !prev)}
                  className={`hover:text-white transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer py-2 ${
                    isLegalOpen ? 'text-white' : ''
                  }`}
                >
                  <span>Legal</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-150 ${isLegalOpen ? 'rotate-180 text-[#22C55E]' : ''}`}
                  />
                </button>

                {isLegalOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-1 w-48 bg-[#111815] border border-[#1E2C25] rounded-xl shadow-2xl py-1 z-50"
                  >
                    <a
                      role="menuitem"
                      href="/privacy-policy"
                      onClick={() => setIsLegalOpen(false)}
                      className="block px-4 py-2.5 text-sm text-[#B6C4BD] hover:text-[#22C55E] hover:bg-[#0A0F0D] transition-colors"
                    >
                      Players Privacy
                    </a>
                    <a
                      role="menuitem"
                      href="/privacy-policy-host"
                      onClick={() => setIsLegalOpen(false)}
                      className="block px-4 py-2.5 text-sm text-[#B6C4BD] hover:text-[#22C55E] hover:bg-[#0A0F0D] transition-colors"
                    >
                      Host Privacy
                    </a>
                  </div>
                )}
              </div>
            </nav>

            {/* Zone 3: Primary Action & Mobile Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsLegalOpen(false);
                  onToggleView();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hidden md:inline-flex items-center justify-center bg-[#22C55E] hover:bg-[#16A34A] text-[#0A0F0D] px-4 lg:px-5 py-2.5 rounded-lg font-semibold text-xs lg:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isOwnerView ? 'For Players' : 'Pitch Owners'}
              </button>

              <button
                type="button"
                aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#1E2C25] bg-[#111815] text-white hover:border-[#22C55E]/50 transition-colors cursor-pointer"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (rendered outside <header> so backdrop-blur never traps fixed height) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="md:hidden fixed inset-x-0 top-20 bottom-0 z-40 bg-[#0A0F0D] border-t border-[#1E2C25] overflow-y-auto"
          >
            <div className="px-5 py-6 space-y-6">
              <nav className="flex flex-col space-y-1">
                <a
                  href="#features"
                  onClick={(e) => handleNavClick(e, 'features', true)}
                  className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-[#E5ECE9] hover:bg-[#111815] hover:text-[#22C55E] transition-colors"
                >
                  Features
                </a>
                <a
                  href="#how-it-works"
                  onClick={(e) => handleNavClick(e, 'how-it-works', true)}
                  className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-[#E5ECE9] hover:bg-[#111815] hover:text-[#22C55E] transition-colors"
                >
                  How It Works
                </a>
                <a
                  href="#showcase"
                  onClick={(e) => handleNavClick(e, 'showcase', true)}
                  className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-[#E5ECE9] hover:bg-[#111815] hover:text-[#22C55E] transition-colors"
                >
                  Venues
                </a>
                <a
                  href="#reviews"
                  onClick={(e) => handleNavClick(e, 'reviews', true)}
                  className="min-h-[44px] flex items-center px-3 rounded-lg text-base font-medium text-[#E5ECE9] hover:bg-[#111815] hover:text-[#22C55E] transition-colors"
                >
                  Reviews
                </a>
                <a
                  href="#agents"
                  onClick={(e) => handleNavClick(e, 'agents', true)}
                  className="min-h-[44px] flex items-center justify-between px-3 rounded-lg text-base font-medium text-[#22C55E] hover:bg-[#111815] transition-colors"
                >
                  <span>Become an Agent</span>
                  <ArrowUpRight size={16} />
                </a>
              </nav>

              <div className="pt-4 border-t border-[#1E2C25] space-y-1">
                <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#889990]">
                  Agent Network
                </p>
                <a
                  href="/agents"
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    linkTo('/agents')(e);
                  }}
                  className="min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-[#B6C4BD] hover:bg-[#111815] hover:text-white transition-colors"
                >
                  Programme Details &amp; Tiers
                </a>
                <a
                  href="/agents/apply"
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    linkTo('/agents/apply')(e);
                  }}
                  className="min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-[#B6C4BD] hover:bg-[#111815] hover:text-white transition-colors"
                >
                  Apply to Become an Agent
                </a>
                <a
                  href="/agents/login"
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    linkTo('/agents/login')(e);
                  }}
                  className="min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-[#B6C4BD] hover:bg-[#111815] hover:text-white transition-colors"
                >
                  Agent Sign In
                </a>
              </div>

              {/* Click-to-expand Legal Dropdown in Mobile Menu */}
              <div className="pt-4 border-t border-[#1E2C25]">
                <button
                  type="button"
                  aria-expanded={isMobileLegalOpen}
                  onClick={() => setIsMobileLegalOpen((prev) => !prev)}
                  className="w-full min-h-[44px] flex items-center justify-between px-3 rounded-lg text-sm font-semibold text-[#B6C4BD] hover:bg-[#111815] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Legal</span>
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-150 ${isMobileLegalOpen ? 'rotate-180 text-[#22C55E]' : ''}`}
                  />
                </button>
                {isMobileLegalOpen && (
                  <div className="mt-1 space-y-1 pl-3">
                    <a
                      href="/privacy-policy"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-[#A3B3AB] hover:bg-[#111815] hover:text-[#22C55E] transition-colors"
                    >
                      Players Privacy
                    </a>
                    <a
                      href="/privacy-policy-host"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-[#A3B3AB] hover:bg-[#111815] hover:text-[#22C55E] transition-colors"
                    >
                      Host Privacy
                    </a>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onToggleView();
                    setIsMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full min-h-[48px] bg-[#22C55E] hover:bg-[#16A34A] text-[#0A0F0D] px-4 py-3 rounded-xl font-semibold text-sm transition-colors cursor-pointer"
                >
                  {isOwnerView ? 'Switch to Player View' : 'Switch to Pitch Owners'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
