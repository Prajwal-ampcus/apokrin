import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { COMPANY_STATISTICS, type CompanyStatItem } from '../data/apokrinData';
import { SectionEyebrowPill } from './ui/section-eyebrow-pill';

const COUNT_DURATION_MS = 2200;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function AnimatedStatCard({
  stat,
  index,
  count,
  prefersReducedMotion,
}: {
  stat: CompanyStatItem;
  index: number;
  count: number;
  prefersReducedMotion: boolean;
}) {
  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex flex-col items-center justify-center px-4 py-6 text-center sm:px-6 sm:py-8"
    >
      {/* Soft ambient cyan-amber glow softly illuminating the metric without any box */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-28 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-95"
        style={{
          background:
            index % 2 === 0
              ? 'radial-gradient(circle, rgba(56, 189, 248, 0.22) 0%, rgba(37, 99, 235, 0.08) 58%, transparent 78%)'
              : 'radial-gradient(circle, rgba(213, 155, 107, 0.22) 0%, rgba(56, 189, 248, 0.1) 58%, transparent 78%)',
        }}
      />

      {/* Monumental Gradient Count-Up Number */}
      <div
        aria-label={stat.displayValue}
        className="apokrin-hero-light-gradient-text relative z-10 font-display text-5xl font-extrabold leading-none tracking-[-0.03em] tabular-nums transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 sm:text-[3.4rem] lg:text-[4rem]"
      >
        {count}
        {stat.suffix}
      </div>

      {/* Expanding Luminous Accent Bar */}
      <span
        aria-hidden="true"
        className="relative z-10 mt-4 h-[2.5px] w-10 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#2563EB] to-[#D59B6B] opacity-75 transition-all duration-300 group-hover:w-16 group-hover:opacity-100"
      />

      {/* Open Metric Name */}
      <p className="relative z-10 mt-3.5 font-display text-[15px] font-bold tracking-tight text-[#0A1128] sm:text-[1.0625rem]">
        {stat.label}
      </p>
    </motion.div>
  );
}

export function CompanyStatsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  const [counts, setCounts] = useState<number[]>(() =>
    COMPANY_STATISTICS.map((stat) =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? stat.target
        : 0,
    ),
  );
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    if (mq.matches) {
      hasCompletedRef.current = true;
      setCounts(COMPANY_STATISTICS.map((stat) => stat.target));
    }
    const onChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) {
        hasCompletedRef.current = true;
        setCounts(COMPANY_STATISTICS.map((stat) => stat.target));
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasEnteredView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasEnteredView]);

  useEffect(() => {
    if (!hasEnteredView || hasCompletedRef.current) return;

    if (prefersReducedMotion) {
      hasCompletedRef.current = true;
      setCounts(COMPANY_STATISTICS.map((stat) => stat.target));
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const rawProgress = Math.min(1, Math.max(0, elapsed / COUNT_DURATION_MS));
      const easedProgress = easeOutCubic(rawProgress);

      setCounts(
        COMPANY_STATISTICS.map((stat) =>
          rawProgress >= 1
            ? stat.target
            : Math.min(stat.target, Math.round(stat.target * easedProgress)),
        ),
      );

      if (rawProgress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        hasCompletedRef.current = true;
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [hasEnteredView, prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="company-impact"
      aria-labelledby="company-impact-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-24"
    >
      <div className="apokrin-container relative z-10">
        {/* Centered Heading & Description */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <SectionEyebrowPill label="Our Impact" />

          <h2
            id="company-impact-heading"
            style={{ textWrap: 'balance' }}
            className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A1128] sm:text-4xl lg:text-[2.65rem]"
          >
            Empowering Digital Transformation{' '}
            <span className="apokrin-hero-light-gradient-text">
              Through Intelligent IT Solutions
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-[1.65] text-[#475569] sm:text-base">
            At Apokrin LLC, we specialize in delivering cutting-edge IT business solutions and
            technology services that empower commercial organizations to overcome today&rsquo;s
            operational challenges and embrace innovation.
          </p>
        </motion.div>

        {/* Open Unboxed Luminous Statistics Strip */}
        <div className="relative mx-auto mt-12 max-w-5xl lg:mt-16">
          <div className="grid grid-cols-2 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#0A1128]/[0.08]">
            {COMPANY_STATISTICS.map((stat, idx) => (
              <AnimatedStatCard
                key={stat.id}
                stat={stat}
                index={idx}
                count={counts[idx] ?? 0}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
