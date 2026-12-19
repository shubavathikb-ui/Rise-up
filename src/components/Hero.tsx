import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { BRAND_ASSETS, BRAND_INFO } from '../data/brandInfo';
import { SafeImage } from './SafeImage';

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B0806] pt-24 pb-20"
    >
      {/* Full-bleed Chikmagalur high-altitude coffee plantation twilight backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <SafeImage
          src={BRAND_ASSETS.chikmagalurPlantation}
          alt="High-altitude Chikmagalur coffee plantation hills with ripe coffee cherries at dusk"
          loading="eager"
          fallbackTitle="Rise Up Filter Coffee"
          className="w-full h-full object-cover object-center brightness-[0.62] contrast-[1.08] saturate-[0.88] animate-hero-zoom"
        />
        {/* Deep top sky & perimeter scrim matching reference atmosphere */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#080604]/95 via-[#120E0B]/35 to-[#0D0907]/92"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(28,16,12,0.18)_0%,rgba(11,8,6,0.82)_80%)]"
        />
      </div>

      {/* Bottom-Right Subtle Filter Coffee Cup Accent on Desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute right-8 bottom-8 z-10 w-56 xl:w-64 overflow-hidden border border-[#B99A5B]/25 bg-[#120E0B]/70 shadow-2xl pointer-events-none"
      >
        <div className="aspect-[16/10] overflow-hidden">
          <SafeImage
            src={BRAND_ASSETS.heroBackdrop}
            alt="Traditional South Indian filter coffee"
            loading="eager"
            className="w-full h-full object-cover brightness-90"
          />
        </div>
      </div>

      {/* Centered Editorial Hero Composition */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center">
        {/* Kicker flanked by thin antique gold rules */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 mb-5">
          <span aria-hidden="true" className="w-6 sm:w-10 h-px bg-[#B99A5B]/75" />
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#D2B880] font-medium">
            IG Road &bull; Chikkamagaluru &bull; Since 1938
          </p>
          <span aria-hidden="true" className="w-6 sm:w-10 h-px bg-[#B99A5B]/75" />
        </div>

        {/* Italic Serif Stacked Headline */}
        <h1 className="font-serif italic font-semibold text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] text-[#F3EBDD] leading-[1.03] tracking-tight drop-shadow-[0_6px_24px_rgba(0,0,0,0.65)]">
          <span className="block">Banni Coffee.</span>
          <span className="block mt-1">
            Kudiyona<span className="text-[#D2B880]">.</span>
          </span>
        </h1>

        {/* Clean Single-Line Subtitle */}
        <p className="mt-6 text-sm sm:text-base md:text-lg text-[#F3EBDD]/85 tracking-[0.03em] font-normal max-w-xl">
          Every Sip From High Altitude Coffee Plantation.
        </p>

        {/* Capsule CTA Pair matching reference */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <a
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold bg-gradient-to-r from-[#E4C67E] via-[#C9A04F] to-[#AF8238] text-[#140D09] shadow-[0_8px_24px_rgba(185,154,91,0.28)] hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[46px]"
          >
            <span>Explore Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={BRAND_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.18em] font-semibold border border-[#F3EBDD]/55 bg-[#120E0B]/55 backdrop-blur-sm text-[#F3EBDD] hover:border-[#D2B880] hover:bg-[#1C100C]/80 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[46px]"
          >
            <MapPin className="w-3.5 h-3.5 text-[#D2B880]" aria-hidden="true" />
            <span>Visit Us</span>
          </a>
        </div>
      </div>
    </section>
  );
};
