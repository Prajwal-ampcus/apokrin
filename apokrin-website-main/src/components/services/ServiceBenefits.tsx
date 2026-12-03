import { CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { getServiceConfig, ServiceId } from '../../data/servicesConfig';
import { SectionEyebrowPill } from '../ui/section-eyebrow-pill';

interface ServiceBenefitsProps {
  serviceId: ServiceId;
  badge?: string;
  heading?: string;
  subtitle?: string;
}

/**
 * Reusable "Why Choose Apokrin" benefits module aligned with the Apokrin light glassmorphic system.
 */
export function ServiceBenefits({
  serviceId,
  badge = 'Why Choose Apokrin',
  heading,
  subtitle,
}: ServiceBenefitsProps) {
  const prefersReducedMotion = useReducedMotion();
  const service = getServiceConfig(serviceId);

  if (!service.benefits.length) return null;

  return (
    <section
      aria-labelledby={`${serviceId}-benefits-heading`}
      className="bg-white py-16 sm:py-24"
    >
      <div className="apokrin-container">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrowPill label={badge} />
          <h2
            id={`${serviceId}-benefits-heading`}
            className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A1128] sm:text-4xl lg:text-[2.65rem]"
          >
            {heading ?? `Why Choose Apokrin for ${service.name}`}
          </h2>
          {subtitle && (
            <p className="mt-4 text-[15px] leading-[1.65] text-[#475569] sm:text-base">{subtitle}</p>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {service.benefits.map((benefit, idx) => (
            <motion.div
              key={benefit}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="apokrin-clay-panel flex items-start gap-3.5 rounded-2xl p-5"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#0A1128]/[0.06] bg-gradient-to-br from-[#F0F9FF] via-white to-[#FFF7ED] text-[#0284C7]">
                <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <p className="text-sm font-medium leading-relaxed text-[#1E293B]">{benefit}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
