import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PracticeArea } from '../../data/apokrinData';
import { getAdjacentServices, getServiceConfig, ServiceId } from '../../data/servicesConfig';
import { SectionEyebrowPill } from '../ui/section-eyebrow-pill';
import { useServiceTransition } from './ServiceTransitionProvider';

interface ServiceCTAProps {
  serviceId: ServiceId;
  onOpenBriefing: (practice?: PracticeArea, brief?: string) => void;
}

/**
 * Synchronized bottom service-to-service navigator & briefing bar.
 * Provides accessible Previous / Next service navigation matching the Hero Compare Slider order.
 */
export function ServiceCTA({ serviceId, onOpenBriefing }: ServiceCTAProps) {
  const prefersReducedMotion = useReducedMotion();
  const { navigateToService, isTransitioning } = useServiceTransition();

  const currentService = getServiceConfig(serviceId);
  const { prev, next, index, total } = getAdjacentServices(serviceId);

  return (
    <section
      aria-labelledby={`${serviceId}-service-switcher-heading`}
      className="bg-white pt-10 pb-14 sm:pt-14 sm:pb-16"
    >
      <div className="apokrin-container">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <SectionEyebrowPill
              label={`Service 0${index + 1} of 0${total} · Continue Exploring`}
            />
            <h2
              id={`${serviceId}-service-switcher-heading`}
              className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A1128] sm:text-4xl"
            >
              Switch Between Apokrin Services
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              onOpenBriefing(currentService.recommendedPractice, currentService.cta.brief)
            }
            className="apokrin-btn-crystal inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-wider uppercase whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9]"
          >
            <span>{currentService.cta.buttonLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Previous Service Card */}
          <button
            type="button"
            disabled={isTransitioning}
            onClick={() => navigateToService(prev.id, 'prev')}
            className="apokrin-clay-panel group flex cursor-pointer items-center justify-between gap-4 rounded-2xl p-5 text-left transition-all duration-250 hover:-translate-y-1 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] sm:p-6"
          >
            <div className="flex items-start gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0A1128]/10 bg-[#F8FAFC] text-[#0A1128] transition-all duration-200 group-hover:-translate-x-1 group-hover:border-[#0EA5E9]/40 group-hover:text-[#0284C7]">
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-xs font-semibold text-[#64748B]">
                  Previous Service · 0{prev.order}
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-[#0A1128] transition-colors group-hover:text-[#0284C7]">
                  {prev.name}
                </p>
                <p className="mt-1 line-clamp-1 text-xs text-[#475569] sm:text-sm">
                  {prev.hero.previewCard.summary}
                </p>
              </div>
            </div>
          </button>

          {/* Next Service Card */}
          <button
            type="button"
            disabled={isTransitioning}
            onClick={() => navigateToService(next.id, 'next')}
            className="apokrin-clay-panel group flex cursor-pointer items-center justify-between gap-4 rounded-2xl p-5 text-left transition-all duration-250 hover:-translate-y-1 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] sm:p-6"
          >
            <div>
              <p className="font-mono text-xs font-semibold text-[#0284C7]">
                Next Service · 0{next.order}
              </p>
              <p className="mt-1 font-display text-lg font-extrabold text-[#0A1128] transition-colors group-hover:text-[#0284C7]">
                {next.name}
              </p>
              <p className="mt-1 line-clamp-1 text-xs text-[#475569] sm:text-sm">
                {next.hero.previewCard.summary}
              </p>
            </div>
            <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A1128] text-[#38BDF8] shadow-[0_6px_16px_rgba(10,17,40,0.2)] transition-transform duration-200 group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
