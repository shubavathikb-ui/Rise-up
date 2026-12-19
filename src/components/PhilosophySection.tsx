import React from 'react';
import { BRAND_ASSETS } from '../data/brandInfo';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

const HIGHLIGHTS = [
  {
    number: '01',
    title: 'EXPERTISE SINCE 1938',
    description: 'A coffee heritage built around years of experience and dedication.',
  },
  {
    number: '02',
    title: 'HIGH-ALTITUDE PLANTATIONS',
    description: 'Coffee sourced from the renowned plantation regions of Chikmagalur.',
  },
  {
    number: '03',
    title: 'AUTHENTIC FILTER COFFEE',
    description: 'A traditional coffee experience prepared with attention to flavour and aroma.',
  },
];

export const PhilosophySection: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="relative bg-[#1C100C] py-24 lg:py-32 border-t border-[#B99A5B]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Text & Three Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.26em] text-[#B99A5B] font-medium mb-4">
                Our Coffee Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F3EBDD] leading-[1.12] tracking-tight">
                THE ART OF AUTHENTIC FILTER COFFEE.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#F3EBDD]/80 leading-relaxed max-w-2xl">
                A celebration of authentic coffee, carefully selected beans and the unmistakable
                aroma of Chikmagalur.
              </p>
            </Reveal>

            {/* Editorial Numbered Highlights (Hairline dividers, no boxy cards) */}
            <div className="mt-12 divide-y divide-[#B99A5B]/20 border-y border-[#B99A5B]/20">
              {HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.number} delayMs={idx * 90}>
                  <div className="py-6 sm:py-7 grid sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                    <div className="sm:col-span-5 flex items-baseline gap-3">
                      <span className="font-serif text-xl text-[#B99A5B] tabular-nums">
                        {item.number}
                      </span>
                      <span aria-hidden="true" className="text-[#B99A5B]/50">
                        &mdash;
                      </span>
                      <h3 className="font-sans text-xs sm:text-sm uppercase tracking-[0.16em] font-semibold text-[#F3EBDD]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-sm sm:text-base text-[#F3EBDD]/75 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Column: Editorial Coffee Preparation Image */}
          <div className="lg:col-span-5 flex">
            <Reveal className="w-full" delayMs={150}>
              <div className="relative h-full min-h-[380px] lg:min-h-[540px] overflow-hidden border border-[#B99A5B]/20 bg-[#120E0B] group">
                <SafeImage
                  src={BRAND_ASSETS.philosophyRoast}
                  alt="Traditional brass South Indian filter coffee brewer dripping dark coffee decoction beside roasted beans"
                  fallbackTitle="Authentic Filter Coffee Craft"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#120E0B]/70 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-0 inset-x-0 p-6">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D2B880]">
                    Chikmagalur Roast &middot; Slow Drip Decoction
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
