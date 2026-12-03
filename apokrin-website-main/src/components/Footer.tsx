import { useState } from 'react';
import { ArrowRight, Mail, MapPin, Phone, X } from 'lucide-react';
import { PracticeArea, ScreenId } from '../data/apokrinData';
import { SERVICES_CONFIG } from '../data/servicesConfig';

interface FooterProps {
  onNavigate: (screen: ScreenId, practice?: PracticeArea, sectionId?: string) => void;
  onOpenBriefing: (practice?: PracticeArea, brief?: string) => void;
}

const FOOTER_SERVICES: {
  label: string;
  screen: ScreenId;
  practice?: PracticeArea;
}[] = SERVICES_CONFIG.map((service) => ({
  label: service.name,
  screen: service.id,
}));

function ApokrinOriginalFooterLogo() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="inline-flex items-center gap-3">
      {imgFailed ? (
        <span className="font-display text-2xl font-extrabold tracking-tight text-white">
          Apokrin
        </span>
      ) : (
        <div className="inline-flex items-center rounded-xl bg-white px-3.5 py-1.5 shadow-[0_8px_22px_rgba(4,8,18,0.45)]">
          <img
            src="/assets/aistudio/image_e1054fa1.png"
            alt="Apokrin logo"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-9 w-auto object-contain select-none"
          />
        </div>
      )}
    </div>
  );
}

const SOCIAL_LINKS = [
  {
    id: 'x',
    label: 'Apokrin on X',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    id: 'facebook',
    label: 'Apokrin on Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Apokrin on Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'linkedin',
    label: 'Apokrin on LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
];

const PRIVACY_SECTIONS = [
  ['Overview', 'Apokrin respects the privacy of website visitors, clients, prospective clients, and partners. This policy explains how we collect, use, protect, and share personal information when you use our website or contact our team.'],
  ['Scope', 'This policy applies to information collected through apokrin.com, briefing and contact requests, service enquiries, and other communications you choose to send us.'],
  ['Personal Data We Collect', 'We may collect contact details such as your name, business email address, phone number, company, job title, and the details you provide in an enquiry. We also receive limited technical information, such as IP address, browser type, device information, pages viewed, and cookie preferences.'],
  ['Purpose of Data Collection', 'We use information to respond to enquiries, arrange consultations, deliver requested services, maintain the security and performance of our website, and meet applicable legal obligations.'],
  ['Consent', 'When you submit information through our website, you consent to its use for the purpose described at collection. You may withdraw consent for optional communications at any time by contacting us.'],
  ['Data Security', 'We use reasonable administrative, technical, and organizational measures designed to protect personal information against unauthorized access, alteration, disclosure, or loss. No online transmission or storage system can be guaranteed completely secure.'],
  ['Sharing Data', 'Apokrin does not sell personal information. We share it only with service providers that help operate our business, professional advisers, or authorities when required by law or to protect our rights and users.'],
  ['Cookie Policy', 'We use essential cookies to make the website work and, where enabled by your choices, analytics cookies to understand and improve website performance. You can update optional cookie choices using the Cookie Preferences control.'],
  ['Data Retention', 'We retain personal information only for as long as needed for the purpose for which it was collected, including to resolve enquiries, maintain business records, and meet legal obligations.'],
  ['Your Rights', 'Depending on applicable law, you may request access to, correction of, deletion of, or information about the personal data we hold about you. We will respond to verified requests in accordance with applicable law.'],
  ['Third-Party Links', 'Our website may link to third-party websites. Their privacy practices are governed by their own policies, and Apokrin is not responsible for their content or practices.'],
  ['Grievance Officer', 'For privacy questions or concerns, please contact our Privacy Desk at Info@apokrin.com. We will review your request and respond as soon as reasonably practicable.'],
  ['Policy Updates', 'We may update this policy when our practices, services, or legal requirements change. The revised policy will be posted here with an updated date.'],
  ['Contact Us', 'For privacy enquiries or requests, email Info@apokrin.com or write to Apokrin, 4656 Westfields Boulevard, Chantilly, VA 20151, United States.'],
] as const;

const PRIVACY_DETAILS: Record<string, string[]> = {
  Overview: [
    'Apokrin is committed to processing personal data lawfully, fairly, and transparently. This policy applies to information we process across our website, business interactions, and recruitment activities.',
    'Where applicable, we process personal data in accordance with relevant privacy and data-protection laws. You may request a copy of this policy or ask a privacy question by contacting our Privacy Desk.',
  ],
  Scope: ['This policy covers browsing the Apokrin website, submitting business, partnership, or vendor enquiries, applying for a role, and other communications you choose to send our team.'],
  'Personal Data We Collect': [
    'Contact enquiries may include your name, business email address, phone number, organization name, and enquiry details. Career enquiries may include contact information, a resume or CV, employment history, qualifications, references, and portfolio materials.',
    'We may also collect technical logs, including IP address, browser and device information, operating system, pages viewed, access timestamps, session tokens, cookie preferences, and analytics information subject to your choices.',
  ],
  'Purpose of Data Collection': [
    'We use personal data to respond to enquiries and project requests; review applications and arrange interviews; support onboarding and contractual administration; improve website performance where optional analytics consent is provided; protect our systems; prevent fraud; and meet legal obligations.',
  ],
  Consent: [
    'By submitting information through our forms, email communications, or recruitment channels, you consent to processing aligned with the stated purpose. You may withdraw consent for optional processing through Cookie Preferences or by contacting our Privacy Desk.',
    'Withdrawal does not affect processing before your request or records we must retain for legal, contractual, tax, employment, or dispute-resolution obligations.',
  ],
  'Data Security': [
    'Apokrin uses reasonable technical and organizational safeguards designed to protect personal information from unauthorized access, loss, alteration, and disclosure. These measures include appropriate encryption and secure transmission practices, role-based access controls, least-privilege permissions, security monitoring, vulnerability management, and confidentiality obligations.',
  ],
  'Sharing Data': [
    'We may share information with authorized service providers, including hosting, email, recruitment, payroll, and background-screening providers; affiliates or delivery partners; professional advisers and auditors; and regulators, law enforcement, courts, or other authorities where required by law or valid legal process.',
  ],
  'Cookie Policy': [
    'We use strictly necessary cookies for core functionality, security, and saving privacy preferences. With your choices, we may use analytics cookies to improve website speed and usability, and optional marketing cookies to measure campaign effectiveness.',
    'You can change or withdraw optional cookie consent at any time through Cookie Preferences or your browser settings.',
  ],
  'Data Retention': [
    'We retain personal data only as long as reasonably necessary for its original purpose, unless a longer period is required by law. General enquiries are retained until resolved; recruitment records are retained for the active hiring process and a reasonable talent-consideration period; and employment, contractual, invoice, and tax records may be retained for statutory periods.',
    'When a retention period ends, information is securely deleted, anonymized, or otherwise disposed of.',
  ],
  'Your Rights': [
    'Depending on applicable law, you may request access to personal data we hold, correction of inaccurate data, deletion, withdrawal of consent, or submit a privacy complaint. We may need to verify your identity before responding.',
    'To exercise these rights, email Info@apokrin.com. We will respond within the timeframe required by applicable law.',
  ],
  'Third-Party Links': ['Our website may link to external websites, client portals, or partner platforms. Apokrin is not responsible for the privacy practices or content of third-party websites. Please review the privacy policy of every external site you visit.'],
  'Grievance Officer': ['For privacy questions, concerns, or complaints, contact the Apokrin Privacy Desk at Info@apokrin.com. We will acknowledge and review requests as soon as reasonably practicable.'],
  'Policy Updates': ['We may update this policy to reflect operational changes, new technologies, or updated legal requirements. When we do, we will revise the Last Updated date. Continued use of our website after an update indicates acknowledgement of the revised policy.'],
  'Contact Us': ['For general privacy enquiries or a copy of this policy, email Info@apokrin.com or write to Apokrin, 4656 Westfields Boulevard, Chantilly, VA 20151, United States.'],
};

function PrivacyPolicyContent() {
  return (
    <div className="grid gap-6 lg:grid-cols-[190px_minmax(0,1fr)]">
      <aside className="hidden self-start rounded-xl border border-[#273853] bg-[#101827] p-4 lg:sticky lg:top-0 lg:block">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#7D8FA9]">Contents</p>
        <ol className="mt-3 space-y-2 text-xs text-[#A9B7CC]">
          {PRIVACY_SECTIONS.map(([title], index) => <li key={title}><a href={`#privacy-${index + 1}`} className="hover:text-white">{index + 1}. {title}</a></li>)}
        </ol>
      </aside>
      <div className="space-y-6">
        <div className="rounded-xl border border-[#273853] bg-[#101827] p-4 text-xs text-[#A9B7CC] sm:flex sm:gap-5">
          <p><strong className="text-white">Effective date:</strong> January 1, 2026</p>
          <p className="mt-1 sm:mt-0"><strong className="text-white">Last updated:</strong> December 1, 2026</p>
        </div>
        {PRIVACY_SECTIONS.map(([title, text], index) => (
          <section id={`privacy-${index + 1}`} key={title} className="scroll-mt-4 border-b border-[#24324B] pb-5 last:border-0">
            <h5 className="font-display text-base font-bold text-white">{index + 1}. {title}</h5>
            <p className="mt-2 text-sm leading-relaxed text-[#A9B7CC]">{text}</p>
            {PRIVACY_DETAILS[title].map((paragraph) => <p key={paragraph} className="mt-3 text-sm leading-relaxed text-[#A9B7CC]">{paragraph}</p>)}
          </section>
        ))}
      </div>
    </div>
  );
}

function SecurityPolicyContent() {
  const sections = [
    ['Authorized Access & System Notice', <><p>This website, its subdomains, underlying infrastructure, web services, APIs, databases, networks, and associated digital systems are the property of Apokrin.</p><p className="mt-3">Access is provided only for lawful business interactions, reviewing services, submitting genuine enquiries or applications, and contacting our authorized representatives. Activity on our web assets may be monitored, logged, and audited to protect our systems, users, and information.</p></>],
    ['Prohibition of Unauthorized Testing & Intrusion', <><p>Apokrin maintains a zero-tolerance approach to unauthorized access, scanning, and system tampering. Unless you hold prior written authorization from Apokrin, the following activities are prohibited:</p><ul className="mt-3 list-disc space-y-2 pl-5"><li><strong className="text-white">Unauthorized penetration testing or vulnerability assessment:</strong> automated scanners, network crawlers, port scans, fuzzers, or manual exploitation against our domains, applications, or public IP addresses.</li><li><strong className="text-white">Denial of service:</strong> flooding, stress testing, degrading, or disrupting a service, server, network pipeline, or application endpoint.</li><li><strong className="text-white">Intrusion or privilege escalation:</strong> attempting to bypass firewalls, authentication mechanisms, API access tokens, directory restrictions, or administrative boundaries.</li><li><strong className="text-white">Data scraping or exfiltration:</strong> accessing, harvesting, copying, or intercepting non-public data, client information, configurations, source files, or directory paths.</li><li><strong className="text-white">Payload injection or tampering:</strong> introducing malicious payloads, SQL queries, XSS, CSRF, shell commands, backdoors, or malicious files through forms, portals, or URL parameters.</li></ul></>],
    ['Legal Consequences & Law Enforcement Referral', <><p>Unauthorized access, attempted breach, system manipulation, or unauthorized testing may violate applicable law. Apokrin may preserve threat intelligence, forensic logs, request headers, timestamps, and originating IP information as part of an incident investigation.</p><ul className="mt-3 list-disc space-y-2 pl-5"><li><strong className="text-white">Defensive response:</strong> we may block IP addresses, ranges, or accounts associated with harmful activity without prior notice.</li><li><strong className="text-white">Law-enforcement escalation:</strong> credible forensic evidence and connection records may be referred to appropriate authorities when warranted.</li><li><strong className="text-white">Available remedies:</strong> Apokrin reserves the right to pursue legal and civil remedies for operational, forensic, legal, and reputational damage caused by unauthorized activity.</li></ul></>],
    ['Coordinated Responsible Reporting', <><p>If you discover a potential vulnerability in good faith, please report it privately and give us reasonable time to investigate and remediate it.</p><ul className="mt-3 list-disc space-y-2 pl-5"><li>Do not exploit the issue or access, extract, modify, or destroy Apokrin or third-party data.</li><li>Do not publish or disclose details before Apokrin has investigated and remediated the issue.</li><li>Include helpful technical context, such as reproduction steps, affected URL, and a remediation suggestion.</li></ul><div className="mt-4 rounded-xl border border-[#273853] border-l-4 border-l-[var(--color-primary)] bg-[#101827] p-4"><p className="font-semibold text-white">Security incident &amp; vulnerability channel</p><dl className="mt-3 grid gap-2 text-sm sm:grid-cols-[110px_1fr]"><dt className="font-semibold text-white">Email</dt><dd><a href="mailto:Info@apokrin.com" className="text-[var(--color-accent)] underline">Info@apokrin.com</a></dd><dt className="font-semibold text-white">Address</dt><dd>Apokrin, 4656 Westfields Boulevard, Chantilly, VA 20151, United States</dd></dl></div></>],
  ] as const;

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="hidden self-start rounded-xl border border-[#273853] bg-[#101827] p-4 lg:sticky lg:top-0 lg:block"><p className="text-[10px] font-bold uppercase tracking-wider text-[#7D8FA9]">Contents</p><ol className="mt-3 space-y-2 text-xs text-[#A9B7CC]">{sections.map(([title], index) => <li key={title}><a href={`#security-${index + 1}`} className="hover:text-white">{index + 1}. {title}</a></li>)}</ol></aside>
      <div className="space-y-6"><div className="rounded-xl border border-[#273853] bg-[#101827] p-4 text-xs text-[#A9B7CC] sm:flex sm:gap-5"><p><strong className="text-white">Effective date:</strong> October 2026</p><p className="mt-1 sm:mt-0"><strong className="text-white">Last updated:</strong> October 2026</p></div>{sections.map(([title, body], index) => <section id={`security-${index + 1}`} key={title} className="scroll-mt-4 border-b border-[#24324B] pb-5 last:border-0"><h5 className="font-display text-base font-bold text-white">{index + 1}. {title}</h5><div className="mt-2 text-sm leading-relaxed text-[#A9B7CC]">{body}</div></section>)}</div>
    </div>
  );
}

function TermsOfServiceContent() {
  const sections = [
    ['Acceptance of Terms', 'By accessing or browsing the Apokrin website and its related subdomains, you acknowledge that you have read, understood, and agree to comply with these Terms of Service. If you do not agree, please discontinue use of the website.'],
    ['Scope of Website', 'Apokrin operates this website to share information about our enterprise technology, cloud, digital transformation, consulting, and related services. Service overviews, case studies, and materials are general information only; they are not a binding commercial offer or service-level guarantee. Formal client engagements are governed by separate written agreements, such as a Master Services Agreement or Statement of Work.'],
    ['Inquiries & Career Submissions', 'When submitting an enquiry, RFP detail, or job application, you agree to provide accurate and current information, not include confidential third-party data, infringing material, or malicious files, and consent to processing of submitted personal data in accordance with our Privacy Policy.'],
    ['Acceptable Use', 'You must not use the website for unlawful, fraudulent, or unauthorized purposes; run automated scrapers, crawlers, vulnerability scanners, or penetration tests without prior written authorization; disrupt or bypass security controls; or reproduce, resell, or commercially exploit website content without written permission.'],
    ['Intellectual Property', 'All text, graphics, logos, trademarks, service marks, software, methodologies, and downloadable materials displayed on this website are owned by or licensed to Apokrin and protected by applicable intellectual-property laws. You receive a limited, revocable, non-transferable license to view or download materials solely for internal, non-commercial evaluation.'],
    ['Third-Party Links', 'This website may contain links to external partner sites, client portals, or industry resources. Apokrin does not control or endorse third-party websites and assumes no responsibility for their content, availability, security, or privacy practices.'],
    ['Disclaimers', 'The website and its content are provided on an “as is” and “as available” basis. While we aim to keep information current and reliable, Apokrin does not guarantee that the website will always be uninterrupted, error-free, or suitable for a particular purpose.'],
    ['Limitation of Liability', 'To the fullest extent permitted by law, Apokrin will not be liable for indirect, incidental, special, consequential, or punitive damages arising from use of, or inability to use, this website.'],
    ['Termination of Access', 'Apokrin may restrict, suspend, or block access to the website at any time without prior notice where we detect a violation of these Terms or unauthorized technical activity.'],
    ['Governing Law & Changes to Terms', 'These Terms are governed by the laws applicable to the relevant Apokrin engagement or, where no written agreement applies, the laws applicable to use of this website. We may update these Terms periodically; revisions take effect when posted with an updated Last Updated date.'],
    ['Contact Us', 'For questions about these Terms of Service, email Info@apokrin.com or write to Apokrin, 4656 Westfields Boulevard, Chantilly, VA 20151, United States.'],
  ] as const;

  return <div className="grid gap-6 lg:grid-cols-[190px_minmax(0,1fr)]"><aside className="hidden self-start rounded-xl border border-[#273853] bg-[#101827] p-4 lg:sticky lg:top-0 lg:block"><p className="text-[10px] font-bold uppercase tracking-wider text-[#7D8FA9]">Contents</p><ol className="mt-3 space-y-2 text-xs text-[#A9B7CC]">{sections.map(([title], index) => <li key={title}><a href={`#terms-${index + 1}`} className="hover:text-white">{index + 1}. {title}</a></li>)}</ol></aside><div className="space-y-6"><div className="rounded-xl border border-[#273853] bg-[#101827] p-4 text-xs text-[#A9B7CC]"><strong className="text-white">Last updated:</strong> December 1, 2026</div>{sections.map(([title, text], index) => <section id={`terms-${index + 1}`} key={title} className="scroll-mt-4 border-b border-[#24324B] pb-5 last:border-0"><h5 className="font-display text-base font-bold text-white">{index + 1}. {title}</h5><p className="mt-2 text-sm leading-relaxed text-[#A9B7CC]">{text}</p></section>)}</div></div>;
}

export function Footer({ onNavigate, onOpenBriefing }: FooterProps) {
  const [policyModal, setPolicyModal] = useState<'privacy' | 'security' | 'terms' | null>(null);

  return (
    <footer
      id="contact-footer"
      data-nav-surface="dark"
      className="relative z-10 overflow-hidden bg-[#02060e] text-white"
    >
      {/* Matching Hero Luminous Top Crystal-Amber Seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.45) 26%, rgba(213, 155, 107, 0.55) 50%, rgba(37, 99, 235, 0.48) 76%, transparent 100%)',
        }}
      />

      {/* Subtle Hero-Matched Atmospheric Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(37, 99, 235, 0.6) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-12 h-80 w-80 rounded-full opacity-18 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(213, 155, 107, 0.55) 0%, transparent 70%)',
        }}
      />

      <div className="apokrin-container relative pt-11 pb-6 sm:pt-12">
        {/* Four-Column Corporate Footer Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 – Company Information */}
          <div className="lg:col-span-3">
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] rounded-xl"
            >
              <ApokrinOriginalFooterLogo />
            </button>

            <div className="mt-6 space-y-3 text-sm text-[#A9B7CC]">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--color-accent)' }}
                />
                <address className="not-italic leading-relaxed">
                  4656 Westfields Boulevard,
                  <br />
                  Chantilly VA 20151
                </address>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--color-accent)' }}
                />
                <a
                  href="tel:+17037226709"
                  className="transition-colors hover:text-white"
                >
                  (+1) 703-722-6709
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  className="h-4 w-4 shrink-0"
                  style={{ color: 'var(--color-accent)' }}
                />
                <a
                  href="mailto:Info@apokrin.com"
                  className="transition-colors hover:text-white"
                >
                  Info@apokrin.com
                </a>
              </div>
            </div>

            {/* Social Media Icons inside Dark Frosted Crystal Containers */}
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-[#A9B7CC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/50 hover:bg-white/[0.08] hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 – Useful Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Useful Links
            </h3>
            <div
              aria-hidden="true"
              className="mt-2 h-0.5 w-8 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #38BDF8 0%, #2563EB 58%, #D59B6B 100%)',
              }}
            />
            <ul className="mt-5 space-y-3 text-sm text-[#A9B7CC]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('overview')}
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicyModal('privacy')}
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicyModal('security')}
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  Security Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setPolicyModal('terms')}
                  className="transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3 – Our Services */}
          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <div
              aria-hidden="true"
              className="mt-2 h-0.5 w-8 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #38BDF8 0%, #2563EB 58%, #D59B6B 100%)',
              }}
            />
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[#A9B7CC] sm:grid-cols-2">
              {FOOTER_SERVICES.map((svc) => (
                <li key={svc.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(svc.screen, svc.practice)}
                    className="text-left transition-colors hover:text-white focus-visible:outline-none focus-visible:underline"
                  >
                    {svc.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 – Contact / Let's Connect */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-md shadow-[0_22px_50px_-14px_rgba(2,6,14,0.85),inset_0_1px_0_rgba(255,255,255,0.12)]">
              <h3 className="font-display text-base font-bold text-white">
                Let&apos;s Connect
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A9B7CC]">
                Ready to modernize your enterprise IT systems, cloud platforms, or staffing
                frameworks? Connect with our team.
              </p>

              <button
                type="button"
                onClick={() => onOpenBriefing()}
                className="apokrin-btn-primary apokrin-hero-cta mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
              >
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="mt-4 border-t border-white/10 pt-4 text-xs text-[#A9B7CC]">
                <span className="block text-[11px] uppercase tracking-wider text-[#7D8FA9]">
                  Direct Email
                </span>
                <a
                  href="mailto:Info@apokrin.com"
                  className="mt-1 inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-[var(--color-accent)]"
                >
                  <Mail className="h-3.5 w-3.5" style={{ color: 'var(--color-accent)' }} />
                  <span>Info@apokrin.com</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[#22304A] pt-5 text-xs text-[#A9B7CC] sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright © 2026 Apokrin. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal for Privacy Policy & Terms & Conditions */}
      {policyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-policy-title"
          className="legal-policy-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div className="legal-policy-modal w-full max-w-5xl overflow-hidden rounded-[1.75rem] text-[#0A1128]">
            <div className="flex items-start justify-between gap-4 border-b border-[#24324B] px-6 pt-6 pb-4">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--color-accent)' }}
                >
                  Apokrin
                </p>
                <h4
                  id="footer-policy-title"
                  className="mt-1 font-display text-xl font-bold text-white"
                >
                  {policyModal === 'privacy' ? 'Privacy Policy' : policyModal === 'security' ? 'Website & System Security Policy' : 'Terms of Service'}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                aria-label="Close legal information dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2A3B59] bg-[#101827] text-[#A9B7CC] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 max-h-[65vh] space-y-3 overflow-y-auto px-6 pb-2 text-sm leading-relaxed text-[#A9B7CC]">
              {policyModal === 'privacy' ? (
                <PrivacyPolicyContent />
              ) : policyModal === 'security' ? (
                <SecurityPolicyContent />
              ) : (
                <TermsOfServiceContent />
              )}
            </div>

            <div className="mt-6 flex justify-end border-t border-[#24324B] px-6 pb-6 pt-4">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="apokrin-btn-primary rounded-lg px-4 py-2 text-xs font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
