import { useState } from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <span className="font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-[0.15em] text-black whitespace-nowrap shrink-0">
        Bentley Dockside
      </span>
    );
  }

  return (
    <img
      src="/src/assets/images/bentley_dockside_logo.png"
      alt="Bentley Dockside Boat Sales"
      loading="eager"
      decoding="async"
      fetchPriority="high"
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`w-auto object-contain block select-none shrink-0 ${
        compact ? 'h-10' : 'h-11 sm:h-12'
      }`}
    />
  );
}
