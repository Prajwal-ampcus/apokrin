import { type ReactNode, useId } from 'react';

interface PartnerLogo {
  id: string;
  name: string;
  renderLogo: () => ReactNode;
}

function IbmStripedLogo() {
  const patternId = useId();

  return (
    <svg
      viewBox="0 0 116 48"
      className="h-7 w-auto sm:h-8"
      role="img"
      aria-label="IBM"
    >
      <defs>
        <pattern
          id={patternId}
          width="10"
          height="4.4"
          patternUnits="userSpaceOnUse"
        >
          <rect x="0" y="0" width="10" height="2.6" fill="#0F4C81" />
        </pattern>
      </defs>
      <text
        x="10"
        y="37"
        fill={`url(#${patternId})`}
        fontFamily="Plus Jakarta Sans, Impact, Arial Black, sans-serif"
        fontWeight="900"
        fontSize="36"
        letterSpacing="1.5"
      >
        IBM
      </text>
    </svg>
  );
}

const PARTNER_LOGOS: PartnerLogo[] = [
  {
    id: 'citibank',
    name: 'Citibank',
    renderLogo: () => (
      <svg
        viewBox="0 0 160 48"
        className="h-7 w-auto sm:h-8"
        role="img"
        aria-label="Citibank"
      >
        <path
          d="M 42 13 C 52 3, 76 3, 86 13"
          fill="none"
          stroke="#E11D48"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <text
          x="12"
          y="35"
          fill="#003B70"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="800"
          fontSize="26"
          letterSpacing="-0.5"
        >
          citibank
        </text>
      </svg>
    ),
  },
  {
    id: 'alibris',
    name: 'Alibris',
    renderLogo: () => (
      <svg
        viewBox="0 0 144 48"
        className="h-7 w-auto sm:h-8"
        role="img"
        aria-label="Alibris"
      >
        <path
          d="M 63 7 C 68 5, 73 8, 71 13 C 67 14, 62 11, 63 7 Z"
          fill="#D97706"
        />
        <text
          x="8"
          y="35"
          fill="#6B1D4A"
          fontFamily="Plus Jakarta Sans, Georgia, serif"
          fontWeight="800"
          fontSize="27"
          letterSpacing="-0.4"
        >
          alibris
        </text>
      </svg>
    ),
  },
  {
    id: 'toyota',
    name: 'Toyota',
    renderLogo: () => (
      <svg
        viewBox="0 0 176 48"
        className="h-7 w-auto sm:h-8"
        role="img"
        aria-label="Toyota"
      >
        <g transform="translate(4, 8)">
          <ellipse
            cx="21"
            cy="16"
            rx="19"
            ry="13"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2.8"
          />
          <ellipse
            cx="21"
            cy="16"
            rx="6"
            ry="12.5"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2.4"
          />
          <ellipse
            cx="21"
            cy="10"
            rx="13.5"
            ry="4.8"
            fill="none"
            stroke="#DC2626"
            strokeWidth="2.4"
          />
        </g>
        <text
          x="52"
          y="32"
          fill="#1E293B"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="800"
          fontSize="20"
          letterSpacing="1.6"
        >
          TOYOTA
        </text>
      </svg>
    ),
  },
  {
    id: 'ibm',
    name: 'IBM',
    renderLogo: () => <IbmStripedLogo />,
  },
  {
    id: 'additech',
    name: 'Additech',
    renderLogo: () => (
      <svg
        viewBox="0 0 164 48"
        className="h-7 w-auto sm:h-8"
        role="img"
        aria-label="Additech"
      >
        <g transform="translate(4, 10)">
          <polygon
            points="14,1 26,8 26,20 14,27 2,20 2,8"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.6"
          />
          <polygon points="14,7 20,17 8,17" fill="#06B6D4" />
        </g>
        <text
          x="38"
          y="31"
          fill="#0F172A"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontWeight="700"
          fontSize="21"
          letterSpacing="-0.3"
        >
          Additech
        </text>
      </svg>
    ),
  },
];

function MarqueeLogoItem({ partner }: { partner: PartnerLogo }) {
  return (
    <div className="flex shrink-0 items-center justify-center py-2 opacity-90 transition-all duration-300 hover:scale-[1.04] hover:opacity-100">
      {partner.renderLogo()}
    </div>
  );
}

export function TrustedCompaniesSection() {
  return (
    <section
      aria-labelledby="trusted-companies-heading"
      className="relative overflow-hidden bg-white py-14 sm:py-16"
    >
      <div className="apokrin-container relative z-10">
        {/* Section Heading */}
        <div className="text-center">
          <h2
            id="trusted-companies-heading"
            style={{ textWrap: 'balance' }}
            className="font-display text-xl font-bold tracking-tight text-[#0A1128] sm:text-2xl"
          >
            Trusted by{' '}
            <span className="apokrin-hero-light-gradient-text">companies</span>{' '}
            around the world
          </h2>
        </div>

        {/* Minimal Seamless Infinite Logo Roller with Soft Edge Fades */}
        <div className="apokrin-marquee-group apokrin-marquee-viewport mx-auto mt-10 max-w-6xl">
          <div className="apokrin-marquee-track">
            <div className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20 lg:gap-28 lg:pr-28 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-8 motion-reduce:pr-0">
              {PARTNER_LOGOS.map((partner) => (
                <MarqueeLogoItem key={`primary-${partner.id}`} partner={partner} />
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-center gap-14 pr-14 sm:gap-20 sm:pr-20 lg:gap-28 lg:pr-28 motion-reduce:hidden"
            >
              {PARTNER_LOGOS.map((partner) => (
                <MarqueeLogoItem key={`duplicate-${partner.id}`} partner={partner} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
