interface SectionEyebrowPillProps {
  label: string;
}

/**
 * Shared Apokrin Hero-matched frosted crystal eyebrow pill with pulsing warm-amber dot.
 */
export function SectionEyebrowPill({ label }: SectionEyebrowPillProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#D59B6B]/30 bg-white/75 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0A1128] backdrop-blur-md shadow-[0_4px_18px_-4px_rgba(6,182,212,0.16),0_0_14px_rgba(213,155,107,0.12),inset_0_1px_0_rgba(255,255,255,0.95)]">
      <span
        aria-hidden="true"
        className="h-2 w-2 rounded-full animate-pulse motion-reduce:animate-none"
        style={{
          background: 'linear-gradient(135deg, #F2D6C0 0%, #D59B6B 65%, #C68A57 100%)',
          boxShadow: '0 0 8px rgba(213, 155, 107, 0.72)',
        }}
      />
      <span>{label}</span>
    </span>
  );
}
