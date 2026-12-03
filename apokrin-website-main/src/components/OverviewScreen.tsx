import { useLayoutEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PracticeArea, ScreenId } from '../data/apokrinData';
import { HomeHeroVideo } from './HomeHeroVideo';
import { TrustedCompaniesSection } from './TrustedCompaniesSection';
import { AboutUsSection } from './AboutUsSection';
import { ServicesStepperSection } from './ServicesStepperSection';
import { CompanyStatsSection } from './CompanyStatsSection';
import { FaqSection } from './FaqSection';

interface OverviewScreenProps {
  onNavigate: (screen: ScreenId, practice?: PracticeArea) => void;
  onOpenBriefing: (practice?: PracticeArea, brief?: string) => void;
}

export function OverviewScreen({ onNavigate, onOpenBriefing }: OverviewScreenProps) {
  const overviewRef = useRef<HTMLDivElement>(null);
  const overlapSheetRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: overlapSheetRef,
    offset: ['start end', 'start start'],
  });

  // Minor backward depth recession as the second section scrolls into view
  const heroScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.974, 0.968]);
  const heroDepthVeilOpacity = useTransform(scrollYProgress, [0, 0.9], [0, 0.24]);
  // Crisp 2-3mm (~10px) white border revealed along left & right edges only during scroll
  const sideBorderScaleX = useTransform(scrollYProgress, [0, 0.34], [0, 1]);

  useLayoutEffect(() => {
    const overview = overviewRef.current;
    const header = overview?.closest('.apokrin-theme-root')?.querySelector('header');
    if (!overview || !header) return;
    const updateNavbarHeight = () => {
      overview.style.setProperty('--hero-navbar-height', `${header.getBoundingClientRect().height}px`);
    };
    updateNavbarHeight();
    const observer = new ResizeObserver(updateNavbarHeight);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={overviewRef} className="relative overflow-x-clip bg-white text-[#0A1128]">
      {/* 1. Sticky Dark Atmospheric Video Hero Layer (recedes gently with left/right white edge borders on scroll) */}
      <div
        data-nav-surface="dark"
        className="sticky top-0 z-10 overflow-hidden bg-[#02060e]"
      >
        <motion.section
          aria-labelledby="home-hero-heading"
          style={
            prefersReducedMotion
              ? undefined
              : {
                  scale: heroScale,
                  transformOrigin: '50% 0%',
                }
          }
          className="apokrin-video-hero relative isolate overflow-hidden will-change-transform"
        >
          <div aria-hidden="true" className="apokrin-hero-ambient-glow" />
          <div aria-hidden="true" className="apokrin-hero-scrim" />

          <div className="apokrin-container apokrin-hero-content relative z-10 pointer-events-none">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left Proposition Column */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#E9CAAE]/25 bg-white/8 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-slate-100 shadow-[0_4px_20px_rgba(6,182,212,0.16),0_0_16px_rgba(213,155,107,0.12)] backdrop-blur-md">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full animate-pulse motion-reduce:animate-none"
                      style={{
                        background: 'linear-gradient(135deg, #F2D6C0 0%, #D59B6B 65%, #C68A57 100%)',
                        boxShadow: '0 0 10px rgba(213, 155, 107, 0.8)',
                      }}
                    />
                    <span>Next Generation Technology</span>
                  </span>

                  <h1
                    id="home-hero-heading"
                    className="apokrin-heading-hero mt-5 font-display font-bold text-white"
                  >
                    <span className="lg:whitespace-nowrap">Driving Digital Transformation</span>{' '}
                    <span className="lg:block lg:whitespace-nowrap">
                      with{' '}
                      <span className="apokrin-hero-gradient-text bg-clip-text text-transparent">
                        Advanced IT &amp; Cloud Services
                      </span>
                    </span>
                  </h1>

                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg lg:text-[1.09375rem]">
                    Transforming businesses through scalable cloud infrastructure, data analytics, modern application development, and innovative technology solutions designed for growth.
                  </p>
                </div>

                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="apokrin-btn-primary apokrin-hero-cta pointer-events-auto inline-flex items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                  >
                    Let’s Connect
                  </button>
                </div>
              </div>
            </div>
          </div>

          <HomeHeroVideo />

          {/* Subtle clickable scroll cue inviting smooth exploration below */}
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center">
            <button
              type="button"
              onClick={() => {
                const target = document.getElementById('home-content-sheet');
                if (target) {
                  target.scrollIntoView({
                    behavior: prefersReducedMotion ? 'auto' : 'smooth',
                    block: 'start',
                  });
                }
              }}
              aria-label="Scroll down to explore services and solutions"
              className="pointer-events-auto inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-semibold tracking-widest uppercase text-slate-300 backdrop-blur-md transition-all duration-200 hover:border-cyan-400/40 hover:bg-white/[0.12] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <span>Scroll to Explore</span>
              <ChevronDown
                className="h-3.5 w-3.5 animate-bounce motion-reduce:animate-none text-cyan-300"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Subtle luminous seam at bottom of hero */}
          <div aria-hidden="true" className="apokrin-hero-bottom-seam" />
        </motion.section>

        {/* Minor backward depth shade overlay as Section 2 overlaps */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: prefersReducedMotion ? 0 : heroDepthVeilOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-[#02060e]"
        />

        {/* Crisp 2-3mm (~10px) white border along Left & Right edges ONLY on scroll */}
        {!prefersReducedMotion && (
          <>
            <motion.div
              aria-hidden="true"
              style={{
                scaleX: sideBorderScaleX,
                transformOrigin: 'left center',
              }}
              className="pointer-events-none absolute inset-y-0 left-0 z-30 w-[10px] bg-white will-change-transform"
            />
            <motion.div
              aria-hidden="true"
              style={{
                scaleX: sideBorderScaleX,
                transformOrigin: 'right center',
              }}
              className="pointer-events-none absolute inset-y-0 right-0 z-30 w-[10px] bg-white will-change-transform"
            />
          </>
        )}
      </div>

      {/* Overlapping White Content Sheet rising cleanly over the receding Hero */}
      <div
        id="home-content-sheet"
        ref={overlapSheetRef}
        data-nav-surface="light"
        className="apokrin-home-overlap-sheet relative z-20 bg-white"
      >
        {/* Smooth curved corner fillets joining Left & Right white borders into Section 2 */}
        {!prefersReducedMotion && (
          <>
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 34 24"
              style={{
                scaleX: sideBorderScaleX,
                transformOrigin: 'left bottom',
              }}
              className="pointer-events-none absolute -top-[23px] left-0 z-30 h-[24px] w-[34px] will-change-transform"
            >
              <path d="M 0 0 H 10 A 24 23 0 0 0 34 23 V 24 H 0 Z" fill="#ffffff" />
            </motion.svg>
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 34 24"
              style={{
                scaleX: sideBorderScaleX,
                transformOrigin: 'right bottom',
              }}
              className="pointer-events-none absolute -top-[23px] right-0 z-30 h-[24px] w-[34px] will-change-transform"
            >
              <path d="M 34 0 H 24 A 24 23 0 0 1 0 23 V 24 H 34 Z" fill="#ffffff" />
            </motion.svg>
          </>
        )}
        {/* 2. Trusted Companies Logo Carousel */}
        <TrustedCompaniesSection />

        {/* 3. About Us Section */}
        <AboutUsSection onNavigate={onNavigate} onOpenBriefing={onOpenBriefing} />

        {/* 4. Interactive 3D Claymorphism Services Stepper */}
        <ServicesStepperSection onNavigateService={(serviceId) => onNavigate(serviceId)} />

        {/* 5. Company Statistics / Our Impact */}
        <CompanyStatsSection />

        {/* 6. Frequently Asked Questions */}
        <FaqSection />
      </div>
    </div>
  );
}
