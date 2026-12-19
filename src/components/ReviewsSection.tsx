import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { Reveal } from './Reveal';

export const ReviewsSection: React.FC = () => {
  return (
    <section
      id="reviews"
      className="relative bg-[#1C100C] py-24 lg:py-32 border-b border-[#B99A5B]/15"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.26em] text-[#B99A5B] font-medium mb-4">
            The Love For Every Cup
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F3EBDD] tracking-tight">
            A COFFEE EXPERIENCE WORTH SHARING.
          </h2>
          <div aria-hidden="true" className="w-16 h-px bg-[#B99A5B]/60 mx-auto mt-7" />
        </Reveal>

        {/* Verified Google Business Profile Metrics */}
        <Reveal delayMs={100}>
          <div className="mt-12 bg-[#120E0B] border border-[#B99A5B]/30 px-6 py-10 sm:px-12 sm:py-14">
            <div className="flex items-center justify-center gap-2 mb-5" aria-label="4.7 out of 5 stars">
              {[0, 1, 2, 3, 4].map((starIdx) => (
                <Star
                  key={starIdx}
                  className={`w-6 h-6 sm:w-7 sm:h-7 ${
                    starIdx < 4
                      ? 'fill-[#B99A5B] text-[#B99A5B]'
                      : 'fill-[#B99A5B]/75 text-[#B99A5B]'
                  }`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-10">
              <div>
                <p className="font-serif text-5xl sm:text-6xl font-semibold text-[#D2B880] tabular-nums">
                  {BRAND_INFO.googleRating} / 5
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#F3EBDD]/70">
                  Google Business Rating
                </p>
              </div>

              <div
                aria-hidden="true"
                className="w-12 h-px sm:w-px sm:h-14 bg-[#B99A5B]/30"
              />

              <div>
                <p className="font-serif text-5xl sm:text-6xl font-semibold text-[#F3EBDD] tabular-nums">
                  {BRAND_INFO.googleReviewCount}
                </p>
                <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#B99A5B]">
                  GOOGLE REVIEWS
                </p>
              </div>
            </div>

            <p className="mt-8 text-sm text-[#F3EBDD]/75 max-w-xl mx-auto leading-relaxed">
              Verified rating and review count from the Rise Up Coffee Cafe Google Business
              Profile on Indira Gandhi Road, Chikkamagaluru.
            </p>

            {/* Functional Google Business Profile Links */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs uppercase tracking-[0.18em] font-semibold bg-[#B99A5B] text-[#120E0B] hover:bg-[#D2B880] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>Read Google Reviews</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-xs uppercase tracking-[0.18em] font-semibold border border-[#B99A5B]/60 text-[#F3EBDD] hover:bg-[#B99A5B]/15 hover:border-[#D2B880] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <span>Write a Review</span>
                <ArrowUpRight className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
