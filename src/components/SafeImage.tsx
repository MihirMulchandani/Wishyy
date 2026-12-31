import { useState } from 'react';
import { Heart } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackBg?: string;
}

export function SafeImage({ src, alt, className = '', fallbackBg = '#fff5f7' }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-4 text-center ${className}`}
        style={{ backgroundColor: fallbackBg }}
        role="img"
        aria-label={alt}
      >
        <Heart className="w-8 h-8 text-rose-300 fill-rose-200 mb-1" />
        <span className="text-xs font-medium text-rose-400">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="eager"
      decoding="async"
    />
  );
}
