import { useState } from 'react';

// Falls back to a neutral illustration when an official photo has not been added yet.
export function ProductImage({
  src,
  alt,
  className = '',
  eager = false,
}: {
  src?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (src && !failed) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className={`object-contain bg-white ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`${alt} (placeholder — official photograph to be added)`}
      className={`flex flex-col items-center justify-center bg-gradient-to-br from-mist to-slate-200 ${className}`}
    >
      <svg viewBox="0 0 160 120" className="h-3/5 w-3/5 max-w-[260px]" aria-hidden>
        <rect x="20" y="14" width="120" height="86" rx="6" fill="#fff" stroke="#1769AA" strokeWidth="3" />
        <rect x="30" y="24" width="100" height="40" rx="3" fill="#D6EAF5" stroke="#1769AA" strokeWidth="2" />
        <path d="M34 70h92" stroke="#16A6A1" strokeWidth="3" />
        <rect x="34" y="78" width="40" height="14" rx="2" fill="#102C46" />
        <circle cx="96" cy="85" r="4" fill="#16A6A1" />
        <circle cx="110" cy="85" r="4" fill="#1769AA" />
        <rect x="26" y="100" width="108" height="6" rx="2" fill="#102C46" />
      </svg>
      <span className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-ink/50">Placeholder image</span>
    </div>
  );
}
