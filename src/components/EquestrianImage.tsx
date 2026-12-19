import { useState } from 'react';
import { BRAND_ASSETS } from '../data/schoolData';

interface EquestrianImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
}

export function EquestrianImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
}: EquestrianImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF4E7] via-[#F4E3CE] to-[#E9D1B3] p-6 text-center ${className}`}
      >
        <img
          src={BRAND_ASSETS.logoCircular}
          alt=""
          aria-hidden="true"
          className="h-24 w-24 object-contain mix-blend-multiply opacity-80"
        />
        <span className="mt-3 font-serif text-base font-semibold text-[#760F20]">
          Escuela de Equitación Los Valle
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
