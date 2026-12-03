import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { APOKRIN_FAQS } from '../data/apokrinData';
import { SectionEyebrowPill } from './ui/section-eyebrow-pill';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(APOKRIN_FAQS[0]?.id ?? null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const hoverTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const cancelHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const handleHoverEnter = (id: string) => {
    cancelHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      setOpenId(id);
    }, 70);
  };

  const handleToggle = (id: string) => {
    cancelHoverTimer();
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-white pt-16 pb-12 sm:pt-24 sm:pb-16"
    >
      <div className="apokrin-container relative z-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Open Editorial Intro Matching About & Services */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <SectionEyebrowPill label="Frequently Asked Questions" />

            <h2
              id="faq-heading"
              style={{ textWrap: 'balance' }}
              className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A1128] sm:text-4xl lg:text-[2.65rem]"
            >
              Got Questions?{' '}
              <span className="apokrin-hero-light-gradient-text">We&apos;ve Got Answers!</span>
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-[1.65] text-[#475569] sm:text-base">
              Wondering what we do, who we help, or how to get in touch? You&rsquo;re in the right
              place. Check out these quick answers to learn more about Apokrin and how we can work
              together.
            </p>

            {/* Hairline Editorial Support Highlights */}
            <ul className="mt-8 hidden max-w-md divide-y divide-[#0A1128]/10 border-y border-[#0A1128]/10 text-[14px] font-medium text-[#334155] lg:block">
              <li className="py-3">Tailored IT consulting, cloud architecture &amp; staffing engagement</li>
              <li className="py-3">Hover or click any question to explore immediate answers</li>
            </ul>
          </motion.div>

          {/* Right Column: Five Interactive White FAQ Accordion Items */}
          <div className="space-y-4 lg:col-span-7" onMouseLeave={cancelHoverTimer}>
            {APOKRIN_FAQS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-answer-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  onMouseEnter={() => handleHoverEnter(item.id)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`rounded-2xl p-[1.5px] transition-all duration-300 ${
                    isOpen ? '' : 'hover:-translate-y-0.5'
                  }`}
                  style={{
                    background: isOpen
                      ? 'linear-gradient(115deg, rgba(56, 189, 248, 0.72) 0%, rgba(37, 99, 235, 0.65) 55%, rgba(213, 155, 107, 0.68) 100%)'
                      : 'linear-gradient(135deg, rgba(10, 17, 40, 0.12) 0%, rgba(10, 17, 40, 0.08) 100%)',
                    boxShadow: isOpen
                      ? '0 16px 36px -14px rgba(14, 165, 233, 0.22), 0 4px 12px -4px rgba(10, 17, 40, 0.06)'
                      : '0 6px 18px -14px rgba(10, 17, 40, 0.1)',
                  }}
                >
                  <div className="rounded-[calc(1rem-1.5px)] bg-white transition-colors duration-300">
                    <h3>
                      <button
                        type="button"
                        id={triggerId}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[calc(1rem-1.5px)] px-5 py-4 text-left sm:px-6 sm:py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-all duration-300 ${
                              isOpen
                                ? 'bg-[#0A1128] text-[#38BDF8] shadow-[0_4px_12px_rgba(14,165,233,0.25)]'
                                : 'border border-[#0A1128]/[0.08] bg-[#F8FAFC] text-[#475569]'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={`font-display text-base font-bold tracking-tight transition-colors sm:text-[1.0625rem] ${
                              isOpen ? 'text-[#0A1128]' : 'text-[#0A1128]/90'
                            }`}
                          >
                            {item.question}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all duration-300 ${
                            isOpen
                              ? 'bg-[#0A1128] text-white shadow-[0_4px_12px_rgba(10,17,40,0.2)]'
                              : 'border border-[#0A1128]/[0.08] bg-[#F8FAFC] text-[#475569]'
                          }`}
                        >
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : 'rotate-0'
                            }`}
                          />
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1, height: 'auto' }
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0, height: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{
                            duration: prefersReducedMotion ? 0 : 0.28,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#E2E8F0] px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6 sm:pl-[4.25rem]">
                            <p className="text-sm leading-relaxed text-[#475569] sm:text-[0.95rem]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
