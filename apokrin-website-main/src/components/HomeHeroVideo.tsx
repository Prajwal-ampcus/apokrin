import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const HERO_VIDEO_SRC =
  '/videos/Glass_cloud_pulsing_with_data_31abefc6_1080p-ezremove.mp4';

export function HomeHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [isVideoReady, setIsVideoReady] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    if (element.readyState >= 2) {
      setIsVideoReady(true);
    }

    if (reducedMotion) {
      element.pause();
    } else {
      void element.play().catch(() => undefined);
    }
  }, [reducedMotion]);

  return (
    <div className="apokrin-hero-video-frame" aria-hidden="true">
      {/* Subtle theme-aware ambient aura behind the pulsing glass cloud */}
      <div className="apokrin-hero-video-aura" />

      <video
        ref={videoRef}
        className={`apokrin-hero-background-video transition-opacity duration-700 ease-out ${
          isVideoReady ? 'opacity-100' : 'opacity-0'
        }`}
        src={HERO_VIDEO_SRC}
        aria-hidden="true"
        autoPlay={!reducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        onLoadedData={() => setIsVideoReady(true)}
        onCanPlay={() => setIsVideoReady(true)}
      />

      {/* Soft perimeter color-blend veil ensuring zero hard edge transitions */}
      <div className="apokrin-hero-video-feather" />
    </div>
  );
}
