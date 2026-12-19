import React from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { Reveal } from './Reveal';

export const VisitUsSection: React.FC = () => {
  return (
    <section
      id="visit"
      className="relative bg-[#160D0A] py-24 lg:py-32 border-b border-[#B99A5B]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.26em] text-[#B99A5B] font-medium mb-4">
              Visit Us
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F3EBDD] leading-[1.08] tracking-tight">
              YOUR NEXT GREAT COFFEE IS WAITING.
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Business Details & Four Functional Contact Buttons */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#1C100C] border border-[#B99A5B]/25 p-7 sm:p-10">
            <div className="space-y-8">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#B99A5B] mb-2">
                  Café Address
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F3EBDD]">
                  {BRAND_INFO.shopName}
                </h3>
                <address className="not-italic mt-3 text-base text-[#F3EBDD]/82 leading-relaxed">
                  {BRAND_INFO.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <p className="mt-2.5 text-xs uppercase tracking-[0.16em] text-[#D2B880] tabular-nums">
                  Google Maps Plus Code: {BRAND_INFO.plusCode}
                </p>
              </div>

              <div className="pt-6 border-t border-[#B99A5B]/20 grid sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B99A5B] flex items-center gap-2 mb-2">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </p>
                  <p className="text-sm font-semibold text-[#F3EBDD] tracking-wide">
                    {BRAND_INFO.openingHoursUpper}
                  </p>
                  <p className="mt-1 text-xs text-[#F3EBDD]/65">
                    Weekly Holiday: {BRAND_INFO.weeklyHoliday}
                  </p>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B99A5B] flex items-center gap-2 mb-2">
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Direct Telephone</span>
                  </p>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="text-base font-semibold text-[#D2B880] hover:text-[#F3EBDD] transition-colors tabular-nums"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Four Required Functional Contact Buttons */}
            <div className="mt-10 pt-8 border-t border-[#B99A5B]/20 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold bg-[#B99A5B] text-[#120E0B] hover:bg-[#D2B880] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={BRAND_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold border border-[#B99A5B]/65 text-[#F3EBDD] hover:bg-[#B99A5B]/15 hover:border-[#D2B880] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <MessageCircle className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={BRAND_INFO.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold border border-[#B99A5B]/45 text-[#F3EBDD]/90 hover:bg-[#B99A5B]/15 hover:border-[#D2B880] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <Navigation className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>

              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold border border-[#B99A5B]/45 text-[#F3EBDD]/90 hover:bg-[#B99A5B]/15 hover:border-[#D2B880] transition-colors whitespace-nowrap min-h-[48px]"
              >
                <ExternalLink className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
                <span>View on Google Maps</span>
              </a>
            </div>
          </div>

          {/* Right: Architectural Location Preview Card for IG Road, Chikkamagaluru */}
          <div className="lg:col-span-6 flex">
            <Reveal delayMs={120} className="w-full flex">
              <div className="relative w-full min-h-[380px] bg-[#120E0B] border border-[#B99A5B]/25 overflow-hidden flex flex-col justify-between p-7 sm:p-10">
                {/* Architectural Grid / Map Motif */}
                <svg
                  viewBox="0 0 600 420"
                  className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern id="coffee-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="#B99A5B"
                        strokeWidth="0.4"
                        strokeOpacity="0.35"
                      />
                    </pattern>
                  </defs>
                  <rect width="600" height="420" fill="url(#coffee-grid)" />
                  <path
                    d="M -20 310 Q 160 250 300 205 T 620 110"
                    fill="none"
                    stroke="#B99A5B"
                    strokeWidth="3"
                    strokeOpacity="0.7"
                  />
                  <path
                    d="M 190 -10 L 265 430"
                    fill="none"
                    stroke="#A66B3F"
                    strokeWidth="1.5"
                    strokeOpacity="0.55"
                  />
                  <path
                    d="M 380 20 L 420 410"
                    fill="none"
                    stroke="#B99A5B"
                    strokeWidth="1.2"
                    strokeOpacity="0.35"
                  />
                  <circle cx="300" cy="205" r="46" fill="none" stroke="#B99A5B" strokeOpacity="0.3" />
                  <circle cx="300" cy="205" r="18" fill="#B99A5B" fillOpacity="0.18" stroke="#B99A5B" />
                </svg>

                {/* Top Pin Marker */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#B99A5B]">
                      Chikkamagaluru &middot; Karnataka
                    </p>
                    <p className="font-serif text-2xl sm:text-3xl text-[#F3EBDD] mt-1">
                      Indira Gandhi Road, Jyoti Nagar
                    </p>
                  </div>
                  <span className="w-11 h-11 inline-flex items-center justify-center bg-[#B99A5B] text-[#120E0B] shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                </div>

                {/* Center Focal Pin */}
                <div className="relative z-10 my-8 flex items-center justify-center">
                  <div className="bg-[#1C100C]/95 border border-[#B99A5B]/50 px-6 py-4 text-center shadow-2xl">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[#B99A5B]">
                      Plus Code {BRAND_INFO.plusCode}
                    </p>
                    <p className="font-serif text-xl sm:text-2xl text-[#F3EBDD] mt-1">
                      Rise Up Coffee Cafe
                    </p>
                    <p className="text-xs text-[#F3EBDD]/70 mt-1">
                      Open Daily &middot; 7:00 AM – 10:00 PM
                    </p>
                  </div>
                </div>

                {/* Bottom Action Strip */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#B99A5B]/20">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#F3EBDD]/75">
                    PIN 577101 &middot; No Weekly Holiday
                  </span>
                  <a
                    href={BRAND_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#D2B880] hover:text-[#F3EBDD] transition-colors"
                  >
                    <span>Open Interactive Map</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
