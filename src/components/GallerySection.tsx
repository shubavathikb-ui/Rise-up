import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/brandInfo';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'davara-pour',
    src: BRAND_ASSETS.heroBackdrop,
    title: 'Traditional Davara Pour',
    caption: 'Authentic South Indian filter coffee poured fresh with golden froth.',
    alt: 'Authentic South Indian filter coffee poured between stainless steel davara and tumbler',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'brass-filter',
    src: BRAND_ASSETS.philosophyRoast,
    title: 'Slow Filter Decoction',
    caption: 'Rich coffee decoction brewed from carefully roasted Chikmagalur beans.',
    alt: 'Traditional South Indian brass coffee filter brewer beside dark roasted beans',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'bakery-pairings',
    src: BRAND_ASSETS.bakeryRefreshments,
    title: 'Coffee & Café Refreshments',
    caption: 'Warm bakery selections paired with freshly brewed filter coffee.',
    alt: 'Muffins, cakes and freshly brewed coffee cups on a dark timber table',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'cold-coffee-craft',
    src: BRAND_ASSETS.coldCoffee,
    title: 'Chilled Cold Coffee & Cold Brew',
    caption: 'Refreshing cold coffee varieties crafted in-house.',
    alt: 'Chilled cold coffee and cold brew in crystal glassware on walnut counter',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'coffee-powder',
    src: BRAND_ASSETS.coffeePowder,
    title: 'Freshly Ground Coffee Powder',
    caption: 'Aromatic filter coffee blends rooted in Chikmagalur craft.',
    alt: 'Freshly ground aromatic filter coffee powder in a brass scoop beside roasted beans',
    spanClass: 'md:col-span-4',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'chikmagalur-estates',
    src: BRAND_ASSETS.chikmagalurPlantation,
    title: 'Chikmagalur Coffee Plantations',
    caption: 'High-altitude estate regions supplying every Rise Up roast.',
    alt: 'Misty high-altitude coffee plantations in Chikmagalur hills at golden hour',
    spanClass: 'md:col-span-12',
    aspectClass: 'aspect-[16/9] md:aspect-[21/9]',
  },
];

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative bg-[#120E0B] py-24 lg:py-32 border-b border-[#B99A5B]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#B99A5B] font-medium mb-4">
                Gallery
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#F3EBDD] tracking-tight">
                THE VISUAL WORLD OF RISE UP.
              </h2>
            </div>
            <p className="text-sm text-[#F3EBDD]/70 max-w-md leading-relaxed">
              Select any frame to explore the craft, aroma and Chikmagalur plantation origins
              behind Rise Up Filter Coffee.
            </p>
          </div>
        </Reveal>

        {/* Asymmetrical Editorial Gallery Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60} className={item.spanClass}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Enlarge ${item.title}`}
                className={`group relative w-full overflow-hidden border border-[#B99A5B]/20 hover:border-[#B99A5B]/75 bg-[#1C100C] text-left transition-colors duration-300 block ${item.aspectClass}`}
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#120E0B]/85 via-[#120E0B]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#F3EBDD] group-hover:text-[#D2B880] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#F3EBDD]/75 line-clamp-1">
                      {item.caption}
                    </p>
                  </div>
                  <span className="w-9 h-9 inline-flex items-center justify-center border border-[#B99A5B]/45 text-[#B99A5B] group-hover:bg-[#B99A5B] group-hover:text-[#120E0B] transition-colors shrink-0">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[70] bg-[#0B0806]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#B99A5B] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(GALLERY_ITEMS.length).padStart(2, '0')}
            </p>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#B99A5B]/40 text-[#F3EBDD] hover:bg-[#B99A5B] hover:text-[#120E0B] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Frame */}
          <div
            className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous image"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#B99A5B]/40 bg-[#1C100C]/80 text-[#F3EBDD] hover:bg-[#B99A5B] hover:text-[#120E0B] transition-colors mr-4 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative max-h-full max-w-4xl w-full flex items-center justify-center overflow-hidden border border-[#B99A5B]/30 bg-[#120E0B]">
              <SafeImage
                src={activeItem.src}
                alt={activeItem.alt}
                loading="eager"
                fallbackTitle={activeItem.title}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#B99A5B]/40 bg-[#1C100C]/80 text-[#F3EBDD] hover:bg-[#B99A5B] hover:text-[#120E0B] transition-colors ml-4 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption & Mobile Prev/Next Controls */}
          <div
            className="max-w-4xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center sm:text-left">
              <h3 className="font-serif text-2xl text-[#D2B880]">{activeItem.title}</h3>
              <p className="text-sm text-[#F3EBDD]/75 mt-1">{activeItem.caption}</p>
            </div>
            <div className="flex sm:hidden items-center gap-3">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous image"
                className="inline-flex items-center justify-center px-5 h-11 border border-[#B99A5B]/40 text-[#F3EBDD] hover:bg-[#B99A5B] hover:text-[#120E0B] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label="Next image"
                className="inline-flex items-center justify-center px-5 h-11 border border-[#B99A5B]/40 text-[#F3EBDD] hover:bg-[#B99A5B] hover:text-[#120E0B] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
