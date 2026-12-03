import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PracticeArea, ScreenId } from '../data/apokrinData';
import { SERVICES_CONFIG } from '../data/servicesConfig';

interface TopBarProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId, practice?: PracticeArea, sectionId?: string) => void;
  onOpenBriefing: (practice?: PracticeArea, brief?: string) => void;
}

type PrimaryNavKey = 'home' | 'about' | 'services' | 'contact';

interface NavbarServiceOption {
  label: string;
  screen: ScreenId;
  practice?: PracticeArea;
}

const NAVBAR_SERVICES: NavbarServiceOption[] = SERVICES_CONFIG.map((service) => ({
  label: service.name,
  screen: service.id,
}));

/**
 * Apokrin multicolor logo rendered on a true transparent background so it blends cleanly
 * inside clear crystal glass without any opaque matte patch.
 */
function ApokrinOriginalNavbarLogo({ crystalDark = false }: { crystalDark?: boolean }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span
        className={`font-display text-[1.35rem] font-extrabold tracking-tight leading-none transition-colors duration-300 ${
          crystalDark ? 'text-white' : 'text-[#16689E]'
        }`}
      >
        Apokrin
      </span>
    );
  }

  return (
    <span className="relative inline-flex items-center">
      <img
        src="/assets/apokrin-logo-transparent.png"
        alt="Apokrin logo"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-8.5 w-auto sm:h-9.5 md:h-[40px] object-contain select-none transition-opacity duration-200 ${
          crystalDark ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <img
        src="/assets/apokrin-logo-crystal.png"
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`pointer-events-none absolute inset-0 h-8.5 w-auto sm:h-9.5 md:h-[40px] object-contain select-none transition-opacity duration-200 drop-shadow-[0_1px_10px_rgba(56,189,248,0.22)] ${
          crystalDark ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  );
}

export function TopBar({ activeScreen, onNavigate, onOpenBriefing }: TopBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeNav, setActiveNav] = useState<PrimaryNavKey>('home');
  const [activeServiceLabel, setActiveServiceLabel] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDarkSurface, setIsDarkSurface] = useState(() => activeScreen === 'overview');

  const dropdownWrapperRef = useRef<HTMLDivElement | null>(null);
  const mobileDrawerRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  // Adaptive navbar contrast: mirror dark glass + white text over dark hero/footer sections,
  // and switch smoothly to light liquid glass + dark text over white/light sections.
  useEffect(() => {
    let rafId = 0;

    const evaluateBackdrop = () => {
      rafId = 0;
      setIsScrolled(window.scrollY > 14);

      const root = mobileDrawerRef.current?.closest('.apokrin-theme-root');
      const barEl = barRef.current;
      if (!root || !barEl) {
        setIsDarkSurface(activeScreen === 'overview');
        return;
      }

      const barRect = barEl.getBoundingClientRect();
      const probeY = barRect.top + barRect.height * 0.55;

      const footerEl = root.querySelector<HTMLElement>('#contact-footer[data-nav-surface="dark"]');
      if (footerEl) {
        const footerRect = footerEl.getBoundingClientRect();
        if (footerRect.top <= probeY && footerRect.bottom >= probeY) {
          setIsDarkSurface(true);
          return;
        }
      }

      if (activeScreen === 'overview') {
        const overlapSheet = root.querySelector<HTMLElement>('[data-nav-surface="light"]');
        if (overlapSheet) {
          const sheetRect = overlapSheet.getBoundingClientRect();
          setIsDarkSurface(sheetRect.top > probeY);
          return;
        }
        setIsDarkSurface(true);
        return;
      }

      setIsDarkSurface(false);
    };

    const scheduleEvaluate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(evaluateBackdrop);
    };

    evaluateBackdrop();
    const initialFrame = window.requestAnimationFrame(evaluateBackdrop);

    window.addEventListener('scroll', scheduleEvaluate, { passive: true });
    window.addEventListener('resize', scheduleEvaluate);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleEvaluate);
      window.removeEventListener('resize', scheduleEvaluate);
    };
  }, [activeScreen]);

  // Sync active nav when navigating via Compare Slider, footer, URL history, or cards
  useEffect(() => {
    const matchedService = SERVICES_CONFIG.find((svc) => svc.id === activeScreen);
    if (matchedService || activeScreen === 'solutions' || activeScreen === 'benchmarks') {
      setActiveNav('services');
      setActiveServiceLabel(matchedService ? matchedService.name : null);
    } else if (activeScreen === 'about') {
      setActiveNav('about');
      setActiveServiceLabel(null);
    } else if (activeScreen === 'contact') {
      setActiveNav('contact');
      setActiveServiceLabel(null);
    } else if (activeScreen === 'overview') {
      setActiveServiceLabel(null);
      setActiveNav('home');
    }
  }, [activeScreen]);

  // Close Services dropdown & mobile menu on Escape or outside click
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (dropdownWrapperRef.current && !dropdownWrapperRef.current.contains(target)) {
        setServicesOpen(false);
      }
      if (mobileDrawerRef.current && !mobileDrawerRef.current.contains(target)) {
        setMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const openServicesHover = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesOpen(true);
  };

  const closeServicesHover = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 140);
  };

  const handleHomeClick = () => {
    setActiveNav('home');
    setActiveServiceLabel(null);
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigate('overview');
  };

  const handleAboutClick = () => {
    setActiveNav('about');
    setActiveServiceLabel(null);
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigate('about');
  };

  const handleContactClick = () => {
    setActiveNav('contact');
    setActiveServiceLabel(null);
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigate('contact');
  };

  const handleServiceSelect = (svc: NavbarServiceOption) => {
    setActiveNav('services');
    setActiveServiceLabel(svc.label);
    setServicesOpen(false);
    setMobileMenuOpen(false);
    onNavigate(svc.screen, svc.practice);
  };

  const isNavActive = (key: PrimaryNavKey) => {
    if (activeScreen === 'about') return key === 'about';
    if (activeScreen === 'contact') return key === 'contact';
    if (activeScreen !== 'overview' && key === 'services') return true;
    return activeNav === key;
  };

  const isOverview = activeScreen === 'overview';
  const isCrystalDark = isDarkSurface;

  return (
    <header
      ref={mobileDrawerRef}
      className={`${
        isOverview ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-40 px-3 pt-2.5 transition-all duration-300 sm:px-5 lg:px-7`}
    >
      {/* Floating Liquid-Glass Navbar Shell */}
      <motion.div
        ref={barRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`apokrin-liquid-glass-bar relative mx-auto max-w-[var(--apokrin-container-max)] rounded-[1.5rem] md:rounded-full ${
          isCrystalDark ? 'apokrin-liquid-glass-bar--crystal' : ''
        } ${isScrolled ? 'apokrin-liquid-glass-bar--scrolled' : ''}`}
      >
        {/* Subtle Specular Edge Highlights Only (clean frosted glassmorphism on light & dark) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <div
            className={`absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent ${
              isCrystalDark ? 'via-white/35' : 'via-white/90'
            } to-transparent`}
          />
          <div
            className={`absolute inset-x-12 bottom-0 h-px bg-gradient-to-r from-transparent ${
              isCrystalDark ? 'via-cyan-200/18' : 'via-slate-400/20'
            } to-transparent`}
          />
        </div>

        {/* Navbar 3-Zone Flex/Grid Content */}
        <div className="relative flex items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-7">
          {/* Left: Original Apokrin Multicolor Logo */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={handleHomeClick}
              className="inline-flex items-center rounded-xl py-0.5 pr-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-strong)]"
              aria-label="Apokrin Home"
            >
              <ApokrinOriginalNavbarLogo crystalDark={isCrystalDark} />
            </button>
          </div>

          {/* Center: Clean Crystal Navigation Links (Desktop & Tablet) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center justify-center gap-1 lg:gap-1.5"
          >
            {/* 1. Home */}
            <button
              type="button"
              onClick={handleHomeClick}
              className={`relative rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-strong)] lg:px-4 ${
                isNavActive('home')
                  ? isCrystalDark
                    ? 'apokrin-crystal-tab-active text-white'
                    : 'apokrin-crystal-tab-light-active text-[var(--color-primary-strong)]'
                  : isCrystalDark
                    ? 'border-transparent text-slate-200 hover:bg-white/[0.08] hover:text-white'
                    : 'border-transparent text-[#0A1128] hover:bg-slate-900/[0.05] hover:text-[var(--color-primary-strong)]'
              }`}
            >
              Home
            </button>

            {/* 2. About Us */}
            <button
              type="button"
              onClick={handleAboutClick}
              className={`relative rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-strong)] lg:px-4 ${
                isNavActive('about')
                  ? isCrystalDark
                    ? 'apokrin-crystal-tab-active text-white'
                    : 'apokrin-crystal-tab-light-active text-[var(--color-primary-strong)]'
                  : isCrystalDark
                    ? 'border-transparent text-slate-200 hover:bg-white/[0.08] hover:text-white'
                    : 'border-transparent text-[#0A1128] hover:bg-slate-900/[0.05] hover:text-[var(--color-primary-strong)]'
              }`}
            >
              About Us
            </button>

            {/* 3. Services (with Frosted Crystal Dropdown) */}
            <div
              ref={dropdownWrapperRef}
              className="relative"
              onMouseEnter={openServicesHover}
              onMouseLeave={closeServicesHover}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-strong)] lg:px-4 ${
                  isNavActive('services') || servicesOpen
                    ? isCrystalDark
                      ? 'apokrin-crystal-tab-active text-white'
                      : 'apokrin-crystal-tab-light-active text-[var(--color-primary-strong)]'
                    : isCrystalDark
                      ? 'border-transparent text-slate-200 hover:bg-white/[0.08] hover:text-white'
                      : 'border-transparent text-[#0A1128] hover:bg-slate-900/[0.05] hover:text-[var(--color-primary-strong)]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Liquid-Glass Services Dropdown Panel */}
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Apokrin Services"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className={`apokrin-liquid-dropdown ${
                      isCrystalDark ? 'apokrin-liquid-dropdown--crystal' : ''
                    } absolute left-1/2 top-full z-[60] mt-3 w-[300px] -translate-x-1/2 origin-top overflow-hidden rounded-2xl p-2`}
                  >
                    {/* Subtle Top-Edge Glass Highlight Only */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent ${
                        isCrystalDark ? 'via-white/50' : 'via-white'
                      } to-transparent`}
                    />

                    <div className="relative flex flex-col gap-0.5">
                      {NAVBAR_SERVICES.map((svc) => {
                        const isServiceActive = activeServiceLabel === svc.label;
                        return (
                          <button
                            key={svc.label}
                            type="button"
                            role="menuitem"
                            onClick={() => handleServiceSelect(svc)}
                            className={`group flex w-full items-center rounded-xl border px-3.5 py-2 text-left text-[13.5px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-strong)] ${
                              isServiceActive
                                ? isCrystalDark
                                  ? 'border-cyan-300/35 bg-white/16 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]'
                                  : 'border-[#C7D2FE]/90 bg-[#E0E7FF]/90 font-semibold text-[#1D4ED8] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_-2px_rgba(37,99,235,0.18)]'
                                : isCrystalDark
                                  ? 'border-transparent text-slate-200 hover:translate-x-1 hover:border-white/20 hover:bg-white/10 hover:text-white'
                                  : 'border-transparent text-[#111827] hover:translate-x-1 hover:border-[#DBEAFE]/90 hover:bg-[#EEF2FF]/95 hover:text-[#1D4ED8] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_8px_-2px_rgba(79,70,229,0.14)]'
                            }`}
                          >
                            <span>{svc.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* 4. Contact */}
            <button
              type="button"
              onClick={handleContactClick}
              className={`relative rounded-full border px-3.5 py-1.5 text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-strong)] lg:px-4 ${
                isNavActive('contact')
                  ? isCrystalDark
                    ? 'apokrin-crystal-tab-active text-white'
                    : 'apokrin-crystal-tab-light-active text-[var(--color-primary-strong)]'
                  : isCrystalDark
                    ? 'border-transparent text-slate-200 hover:bg-white/[0.08] hover:text-white'
                    : 'border-transparent text-[#0A1128] hover:bg-slate-900/[0.05] hover:text-[var(--color-primary-strong)]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Right: Get Started CTA & Mobile Hamburger */}
          <div className="flex items-center justify-end gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBriefing()}
              className="apokrin-btn-crystal hidden md:inline-flex items-center justify-center rounded-full px-4.5 py-2 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-2 lg:px-5"
            >
              Get Started
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={`md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-strong)] ${
                isCrystalDark
                  ? 'border-white/24 bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32)] hover:bg-white/18'
                  : 'border-slate-900/10 bg-white/55 text-[#0A1128] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] hover:bg-white/75'
              }`}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Compact Liquid-Glass Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`apokrin-liquid-dropdown ${
              isCrystalDark ? 'apokrin-liquid-dropdown--crystal' : ''
            } relative mx-auto mt-2 max-h-[calc(100vh-5.5rem)] max-w-[var(--apokrin-container-max)] overflow-y-auto rounded-2xl px-4 py-3.5 md:hidden`}
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              <button
                type="button"
                onClick={handleHomeClick}
                className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                  isNavActive('home')
                    ? isCrystalDark
                      ? 'bg-white/16 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]'
                      : 'bg-white/80 text-[var(--color-primary-strong)] shadow-xs'
                    : isCrystalDark
                      ? 'text-slate-200 hover:bg-white/10 hover:text-white'
                      : 'text-[#0A1128] hover:bg-white/55'
                }`}
              >
                Home
              </button>

              <button
                type="button"
                onClick={handleAboutClick}
                className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                  isNavActive('about')
                    ? isCrystalDark
                      ? 'bg-white/16 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]'
                      : 'bg-white/80 text-[var(--color-primary-strong)] shadow-xs'
                    : isCrystalDark
                      ? 'text-slate-200 hover:bg-white/10 hover:text-white'
                      : 'text-[#0A1128] hover:bg-white/55'
                }`}
              >
                About Us
              </button>

              {/* Mobile Services Expandable Liquid-Glass Submenu */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                    isNavActive('services') || mobileServicesOpen
                      ? isCrystalDark
                        ? 'bg-white/16 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]'
                        : 'bg-white/80 text-[var(--color-primary-strong)] shadow-xs'
                      : isCrystalDark
                        ? 'text-slate-200 hover:bg-white/10 hover:text-white'
                        : 'text-[#0A1128] hover:bg-white/55'
                  }`}
                >
                  <span>Services</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 transition-transform duration-200 ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className={`mt-1 ml-3 flex flex-col gap-0.5 border-l pl-3 ${
                        isCrystalDark ? 'border-white/25' : 'border-white/75'
                      }`}
                    >
                      {NAVBAR_SERVICES.map((svc) => {
                        const isServiceActive = activeServiceLabel === svc.label;
                        return (
                          <button
                            key={svc.label}
                            type="button"
                            onClick={() => handleServiceSelect(svc)}
                            className={`rounded-lg px-3 py-2 text-left text-[13.5px] font-medium transition-all ${
                              isServiceActive
                                ? isCrystalDark
                                  ? 'bg-white/16 font-semibold text-white'
                                  : 'bg-white/80 font-semibold text-[var(--color-primary-strong)]'
                                : isCrystalDark
                                  ? 'text-slate-300 hover:translate-x-1 hover:bg-white/10 hover:text-white'
                                  : 'text-[#1E293B] hover:translate-x-1 hover:bg-white/60 hover:text-[#1D4ED8]'
                            }`}
                          >
                            {svc.label}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={handleContactClick}
                className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                  isNavActive('contact')
                    ? isCrystalDark
                      ? 'bg-white/16 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]'
                      : 'bg-white/80 text-[var(--color-primary-strong)] shadow-xs'
                    : isCrystalDark
                      ? 'text-slate-200 hover:bg-white/10 hover:text-white'
                      : 'text-[#0A1128] hover:bg-white/55'
                }`}
              >
                Contact
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBriefing();
                }}
                className="apokrin-btn-crystal mt-2.5 w-full rounded-full px-4 py-2.5 text-sm font-semibold"
              >
                Get Started
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
