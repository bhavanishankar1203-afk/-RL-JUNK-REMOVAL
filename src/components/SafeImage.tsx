import {useState} from 'react';
import {ImageOff} from 'lucide-react';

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
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0d241c] via-[#14362a] to-[#111513] px-6 text-center text-white/80 ${className}`}
      >
        <ImageOff className="mb-3 h-7 w-7 text-[#84cc16]" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight text-white">
          {fallbackTitle || 'RL Junk Removal'}
        </span>
        <span className="mt-1 text-xs text-white/60">Maryville, Tennessee</span>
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
      className={className}
    />
  );
}
