import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/brandInfo';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface ExperienceCategory {
  title: string;
  description: string;
  image: string;
  alt: string;
  targetMenuId: string;
}

const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  {
    title: 'AUTHENTIC FILTER COFFEE',
    description:
      'Prepared with attention to flavour, aroma and traditional South Indian brewing heritage.',
    image: BRAND_ASSETS.heroBackdrop,
    alt: 'Authentic South Indian filter coffee poured into traditional tumbler',
    targetMenuId: '#menu',
  },
  {
    title: 'SPECIAL COLD COFFEE',
    description:
      'Refreshing cold coffee and chilled coffee varieties crafted for every time of day.',
    image: BRAND_ASSETS.coldCoffee,
    alt: 'Chilled cold coffee varieties served in crystal glassware',
    targetMenuId: '#menu',
  },
  {
    title: 'COFFEE POWDER',
    description:
      'Aromatic coffee blends reflecting Chikmagalur coffee manufacturing and dealing expertise.',
    image: BRAND_ASSETS.coffeePowder,
    alt: 'Freshly ground aromatic filter coffee powder with roasted beans',
    targetMenuId: '#menu',
  },
  {
    title: 'REFRESHMENTS & SNACKS',
    description:
      'Delightful café snacks and bakery pairings designed to complement your cup of coffee.',
    image: BRAND_ASSETS.bakeryRefreshments,
    alt: 'Muffins, cakes and coffee cups served on a warm café table',
    targetMenuId: '#menu',
  },
];

export const SignatureExperience: React.FC = () => {
  return (
    <section className="relative bg-[#120E0B] py-24 lg:py-32 border-t border-[#B99A5B]/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.26em] text-[#B99A5B] font-medium mb-4">
              Discover Our Signature Experience
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#F3EBDD] leading-[1.12] tracking-tight">
              MORE THAN JUST A CUP OF COFFEE.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#F3EBDD]/80 leading-relaxed">
              Discover the rich aroma of authentic filter coffee, refreshing cold coffee varieties
              and delightful refreshments, all brought together under one roof.
            </p>
          </div>
        </Reveal>

        {/* Four Photographic Categories */}
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {EXPERIENCE_CATEGORIES.map((category, idx) => (
            <Reveal key={category.title} delayMs={idx * 80}>
              <a
                href={category.targetMenuId}
                className="group block h-full bg-[#1C100C] border border-[#B99A5B]/20 hover:border-[#B99A5B]/60 transition-colors duration-300 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#120E0B]">
                  <SafeImage
                    src={category.image}
                    alt={category.alt}
                    fallbackTitle={category.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-semibold tracking-wide text-[#D2B880] group-hover:text-[#F3EBDD] transition-colors">
                      {category.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#F3EBDD]/75 leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delayMs={180}>
          <div className="mt-12 flex justify-start">
            <a
              href="#menu"
              className="inline-flex items-center gap-3 px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold bg-[#B99A5B] text-[#120E0B] hover:bg-[#D2B880] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[48px]"
            >
              <span>Explore Full Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
