import {useState} from 'react';
import {Flame} from 'lucide-react';

interface SafeFoodImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SafeFoodImage({src, alt, className = ''}: SafeFoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#222226] via-[#171719] to-[#2B1414] text-[#FFC928] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E52323]/20 text-[#FFC928]">
          <Flame className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold text-[#C8C6C8] line-clamp-1">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
