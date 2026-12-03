import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Trash2 } from 'lucide-react';
import { SectionEyebrowPill } from './ui/section-eyebrow-pill';
import { BriefingRequest } from '../data/apokrinData';

interface EngagementsScreenProps {
  briefings: BriefingRequest[];
  onCancelBriefing: (id: string) => void;
  onContactClick: () => void;
}

export function EngagementsScreen({
  briefings,
  onCancelBriefing,
  onContactClick,
}: EngagementsScreenProps) {
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const shouldReduceMotion = useReducedMotion();

  const visibleBriefings = briefings.filter((b) =>
    filterStatus === 'All' ? true : b.status === filterStatus,
  );

  return (
    <div className="bg-white">
      <div className="apokrin-container py-14 sm:py-16">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pb-8"
        >
          <SectionEyebrowPill label="Executive Advisory & Intake" />
          <h1
            style={{ textWrap: 'balance' }}
            className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0A1128] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]"
          >
            Manage scheduled briefings{' '}
            <span className="apokrin-hero-light-gradient-text">
              and initiate new engagements.
            </span>
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
            Review active executive briefing requests or reach out through our Contact Us page to
            coordinate directly with an Apokrin practice director.
          </p>
        </motion.div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Scheduled Briefings Queue */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-xl font-bold text-[#0A1128]">
              Scheduled Advisory Queue
            </h2>
            <div className="flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] p-1">
              {['All', 'Confirmed', 'Pending Review'].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilterStatus(status)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    filterStatus === status
                      ? 'bg-[#0A1128] text-white'
                      : 'text-[#475569] hover:text-[#0A1128]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {visibleBriefings.length === 0 ? (
            <div className="apokrin-card mt-5 rounded-2xl p-10 text-center">
              <p className="font-display text-base font-bold text-[#0A1128]">
                No briefings in this view
              </p>
              <p className="mt-1 text-sm text-[#475569]">
                Visit our Contact Us page to schedule a new architecture or staffing review.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {visibleBriefings.map((item) => (
                <article key={item.id} className="apokrin-card rounded-2xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#64748B]">
                        <span className="font-mono font-semibold text-[var(--color-primary-strong)]">
                          {item.id.toUpperCase()}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.practice}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.submittedAt}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-[#0A1128]">
                        {item.organization}
                      </h3>
                      <p className="text-xs text-[#64748B]">
                        {item.executiveName} · {item.role} · {item.workEmail}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-semibold ${
                          item.status === 'Confirmed'
                            ? 'text-[var(--color-secondary-text)]'
                            : 'text-[#EA580C]'
                        }`}
                      >
                        {item.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => onCancelBriefing(item.id)}
                        aria-label={`Cancel briefing ${item.id}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] hover:border-[#FCA5A5] hover:text-[#DC2626]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">{item.brief}</p>

                  <div className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs text-[#64748B]">
                    Target Window:{' '}
                    <span className="font-semibold text-[#0A1128]">{item.timeline}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Right: Redirect Card to Contact Us Page */}
        <div className="apokrin-card rounded-2xl p-6 sm:p-8 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-[#0A1128]">Start a New Inquiry</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Submit your project scope, ATS/VMS staffing goals, or enterprise consultation request
            through our dedicated Contact Us page.
          </p>

          <button
            type="button"
            onClick={onContactClick}
            className="apokrin-btn-crystal mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
          >
            <span>Go to Contact Us</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
