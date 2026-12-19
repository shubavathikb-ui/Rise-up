import React from 'react';
import { BRAND_ASSETS } from '../data/brandInfo';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export const BrandStatement: React.FC = () => {
  return (
    <section
      aria-label="Rise Up Brand Statement"
      className="relative bg-[#120E0B] py-28 sm:py-36 lg:py-44 overflow-hidden border-y border-[#B99A5B]/20"
    >
      {/* Subtle Coffee Texture Backdrop */}
      <div className="absolute inset-0 z-0 opacity-20">
        <SafeImage
          src={BRAND_ASSETS.philosophyRoast}
          alt="Roasted Chikmagalur coffee beans backdrop"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#120E0B] via-[#1C100C]/80 to-[#120E0B]"
        />
      </div>

      {/* Oversized Metallic Gold Typography */}
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <div aria-hidden="true" className="w-16 h-px bg-[#B99A5B]/70 mx-auto mb-10" />
          <h2 className="font-serif text-5xl sm:text-7xl lg:text-[6.25rem] font-semibold tracking-tight leading-[1.02] text-gold-metallic">
            RISE UP.
            <br />
            WAKE UP TO THE REAL COFFEE.
          </h2>
          <p className="mt-8 text-xs sm:text-sm uppercase tracking-[0.3em] text-[#F3EBDD]/70">
            Rise Up Filter Coffee &middot; Chikkamagaluru &middot; Since 1938
          </p>
          <div aria-hidden="true" className="w-16 h-px bg-[#B99A5B]/70 mx-auto mt-10" />
        </Reveal>
      </div>
    </section>
  );
};
