import { useState } from 'react';
import { ArrowRight, Bell, Compass, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PracticeArea, ScreenId } from '../data/apokrinData';
import { AnalyticsFocusMode, AnalyticsShowcase3D } from './AnalyticsShowcase3D';
import { ServicePageTemplate } from './services/ServicePageTemplate';
import { SectionEyebrowPill } from './ui/section-eyebrow-pill';

interface AnalyticsServicePageProps {
  onNavigate: (screen: ScreenId, practice?: PracticeArea, sectionId?: string) => void;
  onOpenBriefing: (practice?: PracticeArea, brief?: string) => void;
}

const FOCUS_PRESETS: { id: AnalyticsFocusMode; label: string }[] = [
  { id: 'overview', label: 'Full Dashboard' },
  { id: 'charts', label: '3D Charts & Trends' },
  { id: 'core', label: 'Holographic Core' },
];

export function AnalyticsServicePage({
  onNavigate,
  onOpenBriefing,
}: AnalyticsServicePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [focusMode, setFocusMode] = useState<AnalyticsFocusMode>('overview');

  const scrollToPreview = () => {
    const target = document.getElementById('analytics-preview');
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <ServicePageTemplate
      serviceId="analytics"
      onPrimaryCta={scrollToPreview}
      onSecondaryCta={() => onNavigate('contact')}
      onOpenBriefing={onOpenBriefing}
    >
      {/* =====================================================================
          SECTION 2: CENTRAL 3D ANIMATED COMING SOON SHOWCASE (Compact & Balanced)
         ===================================================================== */}
      <section
        id="analytics-preview"
        aria-label="Interactive 3D Analytics Preview"
        className="relative bg-white py-12 sm:py-16 lg:py-20"
      >
        <div className="apokrin-container">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden rounded-[2rem] border border-[#E2E8F0] bg-gradient-to-br from-white via-[#F8FAFC] to-[#F0F7FF] p-4 shadow-[0_24px_60px_-24px_rgba(10,17,40,0.12)] sm:p-6"
          >
            {/* Subtle Cyan / Amber Soft Glows Matching Home Theme */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 top-1/4 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #38BDF8 0%, transparent 72%)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ background: 'radial-gradient(circle, #D59B6B 0%, transparent 72%)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-6 h-56 w-80 -translate-x-1/2 rounded-full opacity-20 blur-3xl"
              style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 72%)' }}
            />

            {/* Top Interactive Controls Strip */}
            <div className="relative z-10 flex flex-col items-start justify-between gap-3 border-b border-[#E2E8F0]/80 pb-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm"
                  style={{
                    background: 'var(--color-btn-gradient)',
                  }}
                >
                  <Compass className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-extrabold text-[#0A1128]">
                    Next-Gen Analytics Workspace
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Move pointer across the 3D glassmorphic platform to inspect telemetry depth
                  </p>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="3D Analytics focus preset"
                className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#E2E8F0] bg-white/90 p-1 backdrop-blur-sm"
              >
                {FOCUS_PRESETS.map((preset) => {
                  const isActive = focusMode === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFocusMode(preset.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] ${
                        isActive ? 'bg-[#0A1128] text-white shadow-sm' : 'text-[#475569] hover:text-[#0A1128]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Central 3D Animated Glassmorphic Dashboard Stage */}
            <div className="relative z-10 mt-4 h-[350px] w-full overflow-hidden rounded-[1.5rem] border border-white/85 bg-gradient-to-b from-[#F8FBFF]/80 to-[#EEF4FF]/70 sm:h-[420px] lg:h-[460px]">
              <AnalyticsShowcase3D
                focusMode={focusMode}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
              />
            </div>

            {/* Bottom Heading / Description & Compact Action Row */}
            <div className="relative z-10 mt-5 flex flex-col items-start justify-between gap-4 border-t border-[#E2E8F0]/80 pt-5 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <SectionEyebrowPill label="COMING SOON" />
                  <h2 className="font-display text-lg font-extrabold text-[#0A1128] sm:text-xl">
                    Analytics Solutions — Something Intelligent Is Coming.
                  </h2>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                  We&apos;re building smarter analytics experiences to transform your business data
                  into meaningful insights.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBriefing(
                      'Data Platforms',
                      'Early access notification request for upcoming Apokrin Analytics Solutions.',
                    )
                  }
                  className="apokrin-btn-crystal inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-strong)] focus-visible:ring-offset-2"
                >
                  <Bell className="h-4 w-4" aria-hidden="true" />
                  <span>Notify Me at Launch</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('data-analytics')}
                  className="apokrin-btn-secondary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-strong)] focus-visible:ring-offset-2"
                >
                  <Layers className="h-4 w-4 text-[var(--color-primary-strong)]" aria-hidden="true" />
                  <span>Explore Data Analytics</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </ServicePageTemplate>
  );
}
