import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import itServicesSpotlightImg from '../assets/images/it_services_spotlight.jpg';
import { type ScreenId } from '../data/apokrinData';
import {
  ServicesSpotlightVisual,
  type ServiceWorkspaceConfig,
} from './ServicesSpotlightVisual';
import { SectionEyebrowPill } from './ui/section-eyebrow-pill';

interface SpotlightServiceItem {
  id: string;
  screenId: ScreenId;
  title: string;
  description: string;
  bullets: [string, string, string];
  workspace: ServiceWorkspaceConfig;
}

const AUTO_ADVANCE_MS = 7000;

const SPOTLIGHT_SERVICES: SpotlightServiceItem[] = [
  {
    id: 'it-services',
    screenId: 'infrastructure-management',
    title: 'IT Services',
    description:
      'Comprehensive IT consulting, multi-region cloud architecture, proactive NOC operations, and zero-trust security controls continuously engineered to scale mission-critical workloads.',
    bullets: [
      'Multi-region AWS, Azure, and hybrid cloud modernization',
      '24/7 proactive NOC monitoring and automated failover',
      'Zero-trust identity governance and SOC2 hardening',
    ],
    workspace: {
      imageSrc: itServicesSpotlightImg,
      imageAlt: 'Apokrin IT Services enterprise server infrastructure and live telemetry workstations',
      workspaceName: 'Apokrin Cloud',
      domainPath: 'infra-mesh',
      badgeText: '99.99% SLA',
      categoryLabel: 'Cloud & Infrastructure',
      panelTitle: 'Zero-Trust Cloud & NOC Modernization',
      panelSubtitle: 'Multi-region mesh · Automated failover · Security baselines',
      progressLabel: '4 of 5 hardened',
      progressPercent: 84,
      progressRight: 'Live NOC watch',
      sidebarGroupTitle: 'Cluster nodes',
      sidebarItems: [
        'Cluster 1 · AWS-US',
        'Cluster 2 · AZ-EU',
        'Cluster 3 · IAM-Core',
        'Cluster 4 · DR-Mesh',
      ],
      backdropTone: 'azure',
      rows: [
        {
          task: 'Multi-region Kubernetes traffic mesh cutover',
          code: 'INF-104',
          refId: '#801',
          status: 'Healthy',
          statusTone: 'emerald',
        },
        {
          task: 'Zero-trust IAM least-privilege enforcement',
          code: 'INF-108',
          refId: '#806',
          status: 'Healthy',
          statusTone: 'emerald',
        },
        {
          task: 'Automated disaster recovery replica drills',
          code: 'INF-112',
          refId: '#809',
          status: 'Healthy',
          statusTone: 'emerald',
        },
        {
          task: 'Database read-replica failover orchestration',
          code: 'INF-115',
          refId: '#814',
          status: 'Active',
          statusTone: 'blue',
        },
        {
          task: 'Edge WAF inspection & compliance snapshot',
          code: 'INF-119',
          refId: '#817',
          status: 'Audited',
          statusTone: 'emerald',
        },
      ],
      footerNote: '24/7 telemetry with zero-downtime deployment pipelines',
    },
  },
  {
    id: 'staffing',
    screenId: 'staffing',
    title: 'Staffing',
    description:
      'Apokrin delivers customized staffing frameworks through a modern SaaS platform enabling businesses to manage talent sourcing, onboarding, and governance across technical pods under one roof.',
    bullets: [
      'Requirements mapping and curated technical shortlisting',
      'Unified SaaS onboarding and NDA compliance verification',
      'VMS task order tracking and continuous SLA governance',
    ],
    workspace: {
      workspaceName: 'Apokrin VMS',
      domainPath: 'talent-cloud',
      badgeText: '5 pods active',
      categoryLabel: 'Staffing governance',
      panelTitle: 'Enterprise VMS & Pod Onboarding',
      panelSubtitle: 'Requisitions · Screening telemetry · SLA compliance',
      progressLabel: '4 of 5 deployed',
      progressPercent: 80,
      progressRight: '1 in final compliance',
      sidebarGroupTitle: 'Active pods',
      sidebarItems: [
        'Pod 1 · REQ-210',
        'Pod 2 · REQ-214',
        'Pod 3 · REQ-218',
        'Pod 4 · REQ-224',
      ],
      backdropTone: 'ice',
      rows: [
        {
          task: 'Cloud Platform Architect placement synced',
          code: 'REQ-210',
          refId: '#412',
          status: 'Deployed',
          statusTone: 'emerald',
        },
        {
          task: 'Security NDA & background policy verified',
          code: 'REQ-214',
          refId: '#415',
          status: 'Deployed',
          statusTone: 'emerald',
        },
        {
          task: 'DevSecOps engineering cohort provisioned',
          code: 'REQ-218',
          refId: '#419',
          status: 'Deployed',
          statusTone: 'emerald',
        },
        {
          task: 'Enterprise VMS billing & timecards connected',
          code: 'REQ-224',
          refId: '#421',
          status: 'Deployed',
          statusTone: 'emerald',
        },
        {
          task: 'Principal AI Systems Lead final onboarding',
          code: 'REQ-229',
          refId: '#425',
          status: 'In review',
          statusTone: 'blue',
        },
      ],
      footerNote: 'Every candidate & task order tracked under unified SLA governance',
    },
  },
  {
    id: 'mobility',
    screenId: 'mobility',
    title: 'Mobility',
    description:
      'From designing custom cross-platform mobile applications to managing encrypted enterprise device fleets, we deliver end-to-end mobility solutions built for distributed teams.',
    bullets: [
      'Custom iOS, Android, and field operations engineering',
      'Zero-touch MDM enrollment and endpoint encryption',
      'Offline-resilient sync and fleet telemetry diagnostics',
    ],
    workspace: {
      workspaceName: 'Apokrin Mobility',
      domainPath: 'fleet-ops',
      badgeText: '2,480 devices',
      categoryLabel: 'Enterprise mobility',
      panelTitle: 'Cross-Platform Apps & Zero-Touch MDM',
      panelSubtitle: 'Native builds · Encrypted sync · Endpoint fleet policies',
      progressLabel: '99.4% synced',
      progressPercent: 92,
      progressRight: 'OTA release v4.2',
      sidebarGroupTitle: 'Fleet channels',
      sidebarItems: [
        'Build 1 · iOS-Pro',
        'Build 2 · Android',
        'Build 3 · MDM-Sec',
        'Build 4 · Sync-DB',
      ],
      backdropTone: 'teal',
      rows: [
        {
          task: 'Field Workforce iOS & Android v4.2 rollout',
          code: 'MOB-301',
          refId: '#112',
          status: 'Synced',
          statusTone: 'emerald',
        },
        {
          task: 'Zero-touch MDM profile enrollment policies',
          code: 'MOB-304',
          refId: '#115',
          status: 'Synced',
          statusTone: 'emerald',
        },
        {
          task: 'Offline cache store-and-forward queue check',
          code: 'MOB-309',
          refId: '#118',
          status: 'Synced',
          statusTone: 'emerald',
        },
        {
          task: 'Hardware-backed SSO biometric auth token',
          code: 'MOB-312',
          refId: '#122',
          status: 'Rolling out',
          statusTone: 'blue',
        },
        {
          task: 'Real-time mobile telemetry & crash insights',
          code: 'MOB-315',
          refId: '#126',
          status: 'Live',
          statusTone: 'emerald',
        },
      ],
      footerNote: 'Continuous over-the-air lifecycle management across every endpoint',
    },
  },
  {
    id: 'hrms',
    screenId: 'hrms',
    title: 'HRMS',
    description:
      'With automated workflows, granular role-based permissions, and real-time workforce insights, our HRMS streamlines people operations for HR leaders and employees alike.',
    bullets: [
      'Automated onboarding, benefits routing, and payroll sync',
      'Role-based self-service portals and approval matrices',
      'Live headcount utilization and compliance reporting',
    ],
    workspace: {
      workspaceName: 'Apokrin HRMS',
      domainPath: 'people-ops',
      badgeText: '14 cycles live',
      categoryLabel: 'Workforce automation',
      panelTitle: 'Automated Payroll, Access & People Suite',
      panelSubtitle: 'Self-service · Role governance · Real-time HR analytics',
      progressLabel: '14 of 14 verified',
      progressPercent: 95,
      progressRight: 'Cutoff synced',
      sidebarGroupTitle: 'Workflow bots',
      sidebarItems: [
        'Flow 1 · Payroll',
        'Flow 2 · RBAC',
        'Flow 3 · Benefits',
        'Flow 4 · SLA-HR',
      ],
      backdropTone: 'lavender-mist',
      rows: [
        {
          task: 'Automated payroll & tax withholding validation',
          code: 'HRM-402',
          refId: '#310',
          status: 'Synced',
          statusTone: 'emerald',
        },
        {
          task: 'Role-based self-service portal permissions',
          code: 'HRM-406',
          refId: '#314',
          status: 'Synced',
          statusTone: 'emerald',
        },
        {
          task: 'Cross-border benefits & PTO policy ruleset',
          code: 'HRM-411',
          refId: '#318',
          status: 'Synced',
          statusTone: 'emerald',
        },
        {
          task: 'Automated engineering onboarding provisioning',
          code: 'HRM-415',
          refId: '#320',
          status: 'Active',
          statusTone: 'blue',
        },
        {
          task: 'Quarterly workforce utilization export',
          code: 'HRM-419',
          refId: '#322',
          status: 'Ready',
          statusTone: 'emerald',
        },
      ],
      footerNote: 'Role-governed people workflows across global distributed teams',
    },
  },
  {
    id: 'data-analytics',
    screenId: 'data-analytics',
    title: 'Data Analytics',
    description:
      'Transform enterprise operational data into real-time executive dashboards, predictive AI demand models, and governed revenue attribution KPIs for faster strategic execution.',
    bullets: [
      'Unified lakehouse ingestion across ERP and CRM sources',
      'Predictive revenue forecasting and anomaly alerts',
      'Governed executive BI and self-service KPI semantic layer',
    ],
    workspace: {
      workspaceName: 'Apokrin BI',
      domainPath: 'data-warehouse',
      badgeText: '+18.4% lift',
      categoryLabel: 'Predictive intelligence',
      panelTitle: 'Executive Lakehouse & Forecast Telemetry',
      panelSubtitle: 'Streaming pipelines · Predictive KPIs · Data governance',
      progressLabel: '99.2% fidelity',
      progressPercent: 90,
      progressRight: 'Model v3.8 live',
      sidebarGroupTitle: 'Data streams',
      sidebarItems: [
        'Pipe 1 · CRM-ETL',
        'Pipe 2 · ERP-Sync',
        'Pipe 3 · BI-Cube',
        'Pipe 4 · ML-Pred',
      ],
      backdropTone: 'warm-slate',
      rows: [
        {
          task: 'Unified CRM + ERP warehouse ingestion stream',
          code: 'DAT-501',
          refId: '#604',
          status: 'Published',
          statusTone: 'emerald',
        },
        {
          task: 'Q4 cohort conversion & retention forecast model',
          code: 'DAT-505',
          refId: '#608',
          status: 'Published',
          statusTone: 'emerald',
        },
        {
          task: 'Automated supply latency anomaly flagging',
          code: 'DAT-509',
          refId: '#611',
          status: 'Published',
          statusTone: 'emerald',
        },
        {
          task: 'Executive semantic KPI layer lineage audit',
          code: 'DAT-512',
          refId: '#615',
          status: 'Streaming',
          statusTone: 'blue',
        },
        {
          task: 'SOC2 PII masking & column-level ACL check',
          code: 'DAT-516',
          refId: '#619',
          status: 'Verified',
          statusTone: 'emerald',
        },
      ],
      footerNote: 'Governed enterprise telemetry powering real-time leadership decisions',
    },
  },
];

interface ServicesStepperSectionProps {
  onNavigateService?: (serviceId: ScreenId) => void;
}

export function ServicesStepperSection({ onNavigateService }: ServicesStepperSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.25 });
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = SPOTLIGHT_SERVICES[activeIndex];
  const total = SPOTLIGHT_SERVICES.length;

  const handleStep = (delta: 1 | -1) => {
    setActiveIndex((prev) => ((prev + delta) % total + total) % total);
  };

  useEffect(() => {
    if (prefersReducedMotion || !isInView) return;
    const timer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isInView, prefersReducedMotion, total]);

  return (
    <section
      ref={sectionRef}
      id="services-stepper"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-24"
    >
      <div className="apokrin-container relative z-10">
        {/* Clean Editorial Heading + Stationary Arrow Controls */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-3xl">
            <SectionEyebrowPill label="Our Services" />

            <h2
              id="services-heading"
              style={{ textWrap: 'balance' }}
              className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A1128] sm:text-4xl lg:text-[2.65rem]"
            >
              Our Mission Is To Make Your Business{' '}
              <span className="apokrin-hero-light-gradient-text">
                Better Through Technology
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-auto">
            <span className="font-mono text-xs font-semibold tracking-wider text-slate-400 tabular-nums">
              <span className="text-[#0A1128]">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>{' '}
              / {String(total).padStart(2, '0')}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous service"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-[#0A1128]/14 bg-white text-[#0A1128] shadow-xs transition-all duration-200 hover:border-[#0EA5E9]/50 hover:bg-[#F0F9FF] hover:text-[#0284C7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next service"
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-[#0A1128] text-white shadow-xs transition-all duration-200 hover:bg-[#13294B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0EA5E9]"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Synchronized Left-Text / Right-Image Opposite Slide Split */}
        <div className="mt-10 overflow-hidden lg:mt-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Enters smoothly from the Left */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`copy-${activeService.id}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -46 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24 }}
                  transition={{ duration: 0.54, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#0A1128] sm:text-[2rem]">
                    {activeService.title}
                  </h3>

                  <p className="mt-3.5 text-[15px] leading-[1.65] text-[#475569] sm:text-base">
                    {activeService.description}
                  </p>

                  {/* 3 Clean Hairline-Separated Feature Rows */}
                  <ul className="mt-7 divide-y divide-[#0A1128]/12 border-y border-[#0A1128]/12">
                    {activeService.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="py-3.5 text-[14.5px] font-medium leading-snug text-[#334155]"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  {onNavigateService && (
                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() => onNavigateService(activeService.screenId)}
                        className="apokrin-btn-crystal inline-flex cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-wider uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0EA5E9]"
                      >
                        <span>Explore {activeService.title}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Column: Enters smoothly from the Right */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`visual-${activeService.id}`}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 52 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: 24 }}
                  transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
                >
                  <button
                    type="button"
                    onClick={() => onNavigateService?.(activeService.screenId)}
                    aria-label={`Open ${activeService.title} service page`}
                    className="group block w-full cursor-pointer text-left transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0EA5E9]"
                  >
                    <ServicesSpotlightVisual config={activeService.workspace} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
