import { useState } from 'react';
import { RiceGrainIcon } from './Icons';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = '소록소록',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F7F4EE] via-[#EAE3D6] to-[#DFD5C5] text-[#6E6A63] ${className}`}
      >
        <RiceGrainIcon className="w-8 h-8 text-[#A86452]/70" />
        <span className="font-display text-sm tracking-wide text-[#2B332C]/80">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`soft-photo-tone ${className}`}
    />
  );
}
