import { useState } from 'react';
import { APP_ICON_IMAGE } from '../types/app';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  useGenerated?: boolean;
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-9 h-9 rounded-xl',
  md: 'w-12 h-12 rounded-2xl',
  lg: 'w-16 h-16 rounded-2xl',
  xl: 'w-20 h-20 sm:w-24 sm:h-24 rounded-3xl',
};

export function BrandMark({ size = 'md', useGenerated = false, className = '' }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (useGenerated && !imgFailed) {
    return (
      <div
        className={`${SIZE_CLASSES[size]} overflow-hidden shrink-0 bg-[#064E3B] border border-[#047857]/30 shadow-sm ${className}`}
      >
        <img
          src={APP_ICON_IMAGE}
          alt="Amader Khagaria official app icon"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover scale-[1.35]"
        />
      </div>
    );
  }

  return (
    <div
      className={`${SIZE_CLASSES[size]} shrink-0 bg-gradient-to-br from-[#047857] to-[#064E3B] dark:from-[#059669] dark:to-[#064E3B] text-white flex items-center justify-center shadow-sm ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="w-[68%] h-[68%]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 31L32 14L52 31"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19 28V40"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M14 45C22 39 30 39 38 45C42 48 47 47 51 43"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M36 39C36 29 44 23 50 22C50 30 45 38 36 39Z"
          fill="currentColor"
        />
        <path
          d="M28 52C35 55 44 53 50 47"
          stroke="#A7F3D0"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
