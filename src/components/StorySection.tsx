import React from 'react';
import { BRAND_ASSETS } from '../data/brandInfo';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export const StorySection: React.FC = () => {
  return (
    <section
      id="story"
      className="relative bg-[#1C100C] py-24 lg:py-32 border-b border-[#B99A5B]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Split: Heading & Editorial Story Copy */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.26em] text-[#B99A5B] font-medium mb-4">
                Our Story
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F3EBDD] leading-[1.1] tracking-tight">
                A LEGACY BREWED SINCE 1938.
              </h2>
              <div aria-hidden="true" className="w-16 h-px bg-[#B99A5B]/60 my-7" />
              <p className="text-sm uppercase tracking-[0.2em] text-[#D2B880]">
                Rise Up Filter Coffee &middot; Chikmagalur
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-[#F3EBDD]/82 leading-relaxed">
            <Reveal delayMs={80}>
              <p>
                Rise Up Coffee, a coffee franchise of Rise Up Filter Coffee Chikmagalur, is a
                dedicated destination for coffee lovers in and around Chikmagalur. Over the years,
                our coffee house has become a beacon point for coffee lovers, offering a diverse
                range of authentic filter coffee varieties.
              </p>
            </Reveal>
            <Reveal delayMs={140}>
              <p>
                Associated with coffee manufacturing and dealing in Chikmagalur, Rise Up Filter
                Coffee sources every coffee bean from high-altitude coffee plantations. Every sip
                reflects decades of dedication and expertise in this craft since 1938.
              </p>
            </Reveal>
            <Reveal delayMs={200}>
              <p>
                At Rise Up Coffee, we take coffee seriously. Each cup is thoughtfully prepared to
                deliver a pleasant aroma, rich flavour and memorable taste—guided by an unwavering
                commitment to maintaining the highest standards of coffee quality without
                compromise.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Visual Showcase: Plantation Landscape + Heritage Highlights */}
        <div className="mt-16 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-8">
            <Reveal className="h-full">
              <div className="relative h-full min-h-[300px] sm:min-h-[400px] overflow-hidden border border-[#B99A5B]/25 bg-[#120E0B] group">
                <SafeImage
                  src={BRAND_ASSETS.chikmagalurPlantation}
                  alt="High-altitude coffee plantations in the misty hills of Chikmagalur at golden hour"
                  fallbackTitle="Chikmagalur Coffee Estates"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#120E0B]/80 via-transparent to-transparent pointer-events-none"
                />
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#D2B880]">
                    Origin &middot; Chikmagalur Hills, Karnataka
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Two Heritage Highlights */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <Reveal delayMs={120} className="flex-1 flex">
              <div className="w-full bg-[#120E0B] border border-[#B99A5B]/25 p-7 sm:p-8 flex flex-col justify-center">
                <p className="text-xs uppercase tracking-[0.22em] text-[#B99A5B] mb-3">
                  Heritage Milestone
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F3EBDD] leading-snug">
                  EXPERTISE SINCE 1938
                </h3>
                <p className="mt-3 text-sm text-[#F3EBDD]/75 leading-relaxed">
                  Rooted in Chikmagalur&rsquo;s coffee manufacturing and dealing tradition with a
                  long-standing dedication to quality in every cup.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={200} className="flex-1 flex">
              <div className="w-full bg-[#120E0B] border border-[#B99A5B]/25 p-7 sm:p-8 flex flex-col justify-center">
                <p className="text-xs uppercase tracking-[0.22em] text-[#B99A5B] mb-3">
                  Bean Provenance
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F3EBDD] leading-snug">
                  HIGH-ALTITUDE CHIKMAGALUR COFFEE PLANTATIONS
                </h3>
                <p className="mt-3 text-sm text-[#F3EBDD]/75 leading-relaxed">
                  Carefully selected beans grown in Chikmagalur&rsquo;s renowned high-altitude
                  estate regions for balanced aroma and depth.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
