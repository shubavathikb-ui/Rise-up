import React, { useMemo, useState } from 'react';
import {
  Coffee,
  CupSoda,
  Droplets,
  Milk,
  Package,
  Phone,
  Search,
  Sparkles,
  UtensilsCrossed,
  MapPin,
  X,
} from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';
import { MENU_CATEGORIES, MenuCategory } from '../data/menu';
import { Reveal } from './Reveal';

const CategoryIcon: React.FC<{ iconKey: MenuCategory['iconKey'] }> = ({ iconKey }) => {
  const iconProps = { className: 'w-5 h-5 text-[#B99A5B] shrink-0', strokeWidth: 1.5 };
  switch (iconKey) {
    case 'hot-cup':
      return <Coffee {...iconProps} />;
    case 'sparkles-coffee':
      return <Sparkles {...iconProps} />;
    case 'cold-glass':
      return <CupSoda {...iconProps} />;
    case 'milk':
      return <Milk {...iconProps} />;
    case 'tall-cup':
      return <Coffee {...iconProps} />;
    case 'take-away':
      return <Package {...iconProps} />;
    case 'cold-brew':
      return <CupSoda {...iconProps} />;
    case 'snacks':
      return <UtensilsCrossed {...iconProps} />;
    case 'water':
      return <Droplets {...iconProps} />;
  }
};

const MenuCategoryCard: React.FC<{ category: MenuCategory }> = ({ category }) => {
  return (
    <article
      id={`menu-cat-${category.id}`}
      className="bg-[#1C100C] border border-[#B99A5B]/25 p-6 sm:p-8 transition-colors duration-200 hover:border-[#B99A5B]/50"
    >
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#B99A5B]/20">
        <div className="flex items-center gap-3.5 min-w-0">
          <CategoryIcon iconKey={category.iconKey} />
          <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#D2B880] tracking-wide truncate">
            {category.title}
          </h3>
        </div>
        <span className="text-xs font-medium tracking-[0.2em] text-[#B99A5B]/70 tabular-nums shrink-0">
          {category.number}
        </span>
      </div>

      {category.items.length > 0 ? (
        <ul className="mt-5 space-y-3.5">
          {category.items.map((item) => (
            <li key={item.name} className="flex items-baseline gap-2.5">
              <div className="min-w-0">
                <span className="text-sm sm:text-base font-medium text-[#F3EBDD]">
                  {item.name}
                </span>
                {item.note && (
                  <p className="text-xs text-[#F3EBDD]/60 mt-0.5">{item.note}</p>
                )}
              </div>
              <span
                aria-hidden="true"
                className="flex-1 border-b border-dotted border-[#B99A5B]/35 min-w-[24px] -translate-y-1"
              />
              <span className="text-sm sm:text-base font-semibold text-[#D2B880] tabular-nums shrink-0">
                {item.price}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5">
          <div className="flex items-baseline gap-2.5 text-sm text-[#F3EBDD]/75">
            <span>Counter Selection</span>
            <span
              aria-hidden="true"
              className="flex-1 border-b border-dotted border-[#B99A5B]/30 min-w-[24px] -translate-y-1"
            />
            <span className="text-xs uppercase tracking-[0.14em] text-[#B99A5B] tabular-nums shrink-0">
              Menu Board Verification
            </span>
          </div>
          <p className="mt-3 text-xs sm:text-sm text-[#F3EBDD]/65 leading-relaxed">
            {category.verificationNotice}
          </p>
        </div>
      )}
    </article>
  );
};

export const MenuSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_CATEGORIES.filter((cat) => {
      if (activeCategory !== 'all' && cat.id !== activeCategory) {
        return false;
      }
      if (!query) return true;
      const matchesTitle = cat.title.toLowerCase().includes(query);
      const matchesItems = cat.items.some((item) =>
        item.name.toLowerCase().includes(query)
      );
      return matchesTitle || matchesItems;
    });
  }, [searchQuery, activeCategory]);

  const leftColumn = filteredCategories.filter((c) => c.column === 'left');
  const rightColumn = filteredCategories.filter((c) => c.column === 'right');

  return (
    <section
      id="menu"
      className="relative bg-[#160D0A] py-24 lg:py-32 border-b border-[#B99A5B]/15"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.26em] text-[#B99A5B] font-medium mb-4">
              Digital Menu Board
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F3EBDD] tracking-tight">
              THE RISE UP MENU
            </h2>
            <p className="mt-4 text-xs sm:text-sm uppercase tracking-[0.24em] text-[#D2B880] font-medium">
              A PERFECT CUP FOR EVERY MOMENT.
            </p>
            <div aria-hidden="true" className="w-16 h-px bg-[#B99A5B]/60 mx-auto mt-7" />
          </div>
        </Reveal>

        {/* Search & Category Navigation */}
        <div className="mt-12 space-y-5">
          <div className="max-w-xl mx-auto relative">
            <Search
              className="w-4 h-4 text-[#B99A5B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="menu-search" className="sr-only">
              Search menu categories or items
            </label>
            <input
              id="menu-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coffee categories, cold brew, snacks..."
              className="w-full bg-[#1C100C] border border-[#B99A5B]/30 focus:border-[#B99A5B] text-sm text-[#F3EBDD] placeholder:text-[#F3EBDD]/45 pl-11 pr-10 py-3.5 outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear menu search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#F3EBDD]/60 hover:text-[#B99A5B]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] font-medium border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                activeCategory === 'all'
                  ? 'bg-[#B99A5B] text-[#120E0B] border-[#B99A5B]'
                  : 'bg-[#1C100C] text-[#F3EBDD]/80 border-[#B99A5B]/25 hover:border-[#B99A5B]/60 hover:text-[#F3EBDD]'
              }`}
            >
              All Categories
            </button>
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] font-medium border transition-colors whitespace-nowrap shrink-0 min-h-[40px] ${
                  activeCategory === cat.id
                    ? 'bg-[#B99A5B] text-[#120E0B] border-[#B99A5B]'
                    : 'bg-[#1C100C] text-[#F3EBDD]/80 border-[#B99A5B]/25 hover:border-[#B99A5B]/60 hover:text-[#F3EBDD]'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Two-Column Desktop / Single-Column Mobile Menu Grid */}
        {filteredCategories.length === 0 ? (
          <div className="mt-14 bg-[#1C100C] border border-[#B99A5B]/25 p-10 text-center max-w-xl mx-auto">
            <p className="font-serif text-2xl text-[#F3EBDD]">No matching categories found</p>
            <p className="mt-2 text-sm text-[#F3EBDD]/70">
              Reset your search or category filter to view all nine Rise Up menu sections.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-6 px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold bg-[#B99A5B] text-[#120E0B] hover:bg-[#D2B880] transition-colors"
            >
              Show Complete Menu
            </button>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-start">
            {leftColumn.length > 0 && (
              <div className="space-y-6">
                {leftColumn.map((category) => (
                  <MenuCategoryCard key={category.id} category={category} />
                ))}
              </div>
            )}

            {rightColumn.length > 0 && (
              <div className="space-y-6">
                {rightColumn.map((category) => (
                  <MenuCategoryCard key={category.id} category={category} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Menu Bottom Utility & Order Actions */}
        <Reveal delayMs={120}>
          <div className="mt-14 pt-10 border-t border-[#B99A5B]/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-sm text-[#F3EBDD]/75 text-center md:text-left max-w-xl leading-relaxed">
              Menu structure follows the official Rise Up Coffee Shop counter board. For live
              daily availability and take-away coffee powder packs, call our IG Road counter.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto shrink-0">
              <a
                href={BRAND_INFO.phoneHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold bg-[#B99A5B] text-[#120E0B] hover:bg-[#D2B880] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call to Order</span>
              </a>
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold border border-[#B99A5B]/60 text-[#F3EBDD] hover:bg-[#B99A5B]/15 hover:border-[#D2B880] transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <MapPin className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
                <span>Visit Our Cafe</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
