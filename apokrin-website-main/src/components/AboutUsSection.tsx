import { lazy, Suspense } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { PracticeArea, ScreenId } from '../data/apokrinData';
import { SectionEyebrowPill } from './ui/section-eyebrow-pill';

const AboutEcosystem3D = lazy(() =>
  import('./AboutEcosystem3D').then((m) => ({ default: m.AboutEcosystem3D })),
);

interface AboutUsSectionProps {
  onNavigate: (screen: ScreenId, practice?: PracticeArea) => void;
  onOpenBriefing?: (practice?: PracticeArea, brief?: string) => void;
}

export function AboutUsSection({ onNavigate }: AboutUsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about-us"
      aria-labelledby="about-us-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-24"
    >
      <div className="apokrin-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Open Editorial Typography + Executive Crystal CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            {/* Hero-Matched Translucent Pill Badge */}
            <SectionEyebrowPill label="About Us" />

            {/* Open Typographic Headline */}
            <h2
              id="about-us-heading"
              style={{ textWrap: 'balance' }}
              className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A1128] sm:text-4xl lg:text-[2.65rem]"
            >
              Empowering Digital Transformation{' '}
              <span className="apokrin-hero-light-gradient-text">
                Through Intelligent IT Solutions
              </span>
            </h2>

            {/* Clean Unboxed Editorial Copy Directly on White Canvas */}
            <p className="mt-5 max-w-xl text-[15px] leading-[1.65] text-[#475569] sm:text-base">
              Apokrin LLC delivers innovative IT solutions and intelligent technology services to
              help businesses grow, streamline operations, and stay competitive. We specialize in
              IT consulting, cloud solutions, AI-driven transformation, data analytics,
              cybersecurity, and scalable infrastructure. Our tailored strategies empower
              organizations to solve complex challenges, modernize systems, and embrace digital
              transformation with confidence. With Apokrin LLC as your technology partner, you gain
              future-ready solutions designed to drive sustainable success in today&rsquo;s evolving
              market.
            </p>

            {/* Executive Crystal CTA Button */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="apokrin-btn-crystal inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs font-bold tracking-wider uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0EA5E9]"
              >
                <span>LEARN MORE ABOUT US</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Open Circular Crystal Glass Portal & Interactive 3D Ecosystem */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <Suspense
              fallback={
                <div className="flex h-[370px] w-full items-center justify-center sm:h-[450px] lg:h-[480px]">
                  <div
                    className="h-48 w-48 rounded-full blur-2xl"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(56, 189, 248, 0.24) 0%, rgba(213, 155, 107, 0.16) 50%, transparent 74%)',
                    }}
                  />
                </div>
              }
            >
              <AboutEcosystem3D />
            </Suspense>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
