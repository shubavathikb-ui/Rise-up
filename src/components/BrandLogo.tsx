import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/brandInfo';

interface BrandLogoProps {
  className?: string;
  size?: 'nav' | 'footer';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'nav',
}) => {
  const [imgError, setImgError] = useState(false);

  if (BRAND_ASSETS.customLogoUrl && !imgError) {
    const dimensions =
      size === 'footer'
        ? 'w-44 sm:w-52 aspect-[16/9]'
        : 'w-32 sm:w-40 lg:w-44 aspect-[16/9]';

    return (
      <span
        className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 ${dimensions} ${className}`}
      >
        <img
          src={BRAND_ASSETS.customLogoUrl}
          alt="Rise Up Fresh Filter Coffee"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-[50%_52%] scale-[1.12] mix-blend-screen brightness-110 contrast-110 select-none"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="18" cy="18" r="16.5" stroke="#B99A5B" strokeWidth="1.2" />
        <path
          d="M12 18.5C12 22.6 14.6 25.5 18 25.5C21.4 25.5 24 22.6 24 18.5H12Z"
          stroke="#B99A5B"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M10.5 27.5H25.5" stroke="#B99A5B" strokeWidth="1.2" strokeLinecap="round" />
        <path
          d="M15.2 14.5C15.2 12.8 16.5 12 16.5 10.3"
          stroke="#B99A5B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M20.8 14.5C20.8 12.8 19.5 12 19.5 10.3"
          stroke="#B99A5B"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-serif text-lg sm:text-xl font-semibold tracking-[0.14em] text-[#F3EBDD] uppercase">
        Rise Up Filter Coffee
      </span>
    </span>
  );
};
