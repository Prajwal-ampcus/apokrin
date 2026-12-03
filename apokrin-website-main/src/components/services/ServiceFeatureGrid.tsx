import { lazy, Suspense } from 'react';
import { getServiceConfig, ServiceId } from '../../data/servicesConfig';
import { SectionEyebrowPill } from '../ui/section-eyebrow-pill';

const LazyDisintegratingFeatureGallery = lazy(() =>
  import('./DisintegratingFeatureGallery').then((mod) => ({
    default: mod.DisintegratingFeatureGallery,
  })),
);

interface ServiceFeatureGridProps {
  serviceId: ServiceId;
}

function GalleryFallbackSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {[0, 1, 2].map((idx) => (
        <div
          key={idx}
          className="apokrin-clay-panel flex flex-col rounded-[1.85rem] border border-white/95 p-5"
        >
          <div className="aspect-[16/10] w-full animate-pulse rounded-[1.35rem] bg-[#E2E8F0]/70" />
          <div className="mt-5 h-3 w-28 animate-pulse rounded-full bg-[#E2E8F0]" />
          <div className="mt-3 h-5 w-3/4 animate-pulse rounded-lg bg-[#E2E8F0]" />
          <div className="mt-2 h-4 w-full animate-pulse rounded-lg bg-[#E2E8F0]/75" />
        </div>
      ))}
    </div>
  );
}

/**
 * Unified Disintegrating Gallery section shared across all 9 Apokrin service pages.
 * Lazy-loads the canvas particle gallery and strictly scopes cards to the active serviceId.
 */
export function ServiceFeatureGrid({ serviceId }: ServiceFeatureGridProps) {
  const service = getServiceConfig(serviceId);
  const { gallerySection } = service;

  if (!gallerySection.cards.length) return null;

  return (
    <section
      aria-labelledby={`${serviceId}-interactive-gallery-heading`}
      className="bg-white py-16 sm:py-24"
    >
      <div className="apokrin-container">
        <div className="mx-auto max-w-3xl text-center">
          <SectionEyebrowPill label={gallerySection.badge} />

          <h2
            id={`${serviceId}-interactive-gallery-heading`}
            className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0A1128] sm:text-4xl lg:text-[2.65rem]"
          >
            {gallerySection.headingPrefix}
            <span className="apokrin-hero-light-gradient-text">{gallerySection.headingHighlight}</span>
          </h2>

          <p className="mt-4 text-[15px] leading-[1.65] text-[#475569] sm:text-base">
            {gallerySection.subtitle}
          </p>
        </div>

        <div className="mt-10">
          <Suspense fallback={<GalleryFallbackSkeleton />}>
            <LazyDisintegratingFeatureGallery key={serviceId} cards={gallerySection.cards} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
