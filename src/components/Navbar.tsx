import React, { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/brandInfo';
import { BrandLogo } from './BrandLogo';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollMarker = window.scrollY + 140;
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#120E0B]/92 backdrop-blur-md border-b border-[#B99A5B]/25 shadow-lg shadow-black/30'
          : 'bg-gradient-to-b from-[#090705]/90 via-[#090705]/50 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 h-16 sm:h-20 lg:h-24 flex items-center justify-between gap-3 sm:gap-8">
        {/* Left: Official Rise Up Logo */}
        <a
          href="#home"
          onClick={() => setActiveHref('#home')}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:rounded"
          aria-label="Rise Up Fresh Filter Coffee Home"
        >
          <BrandLogo className="!w-24 sm:!w-36 lg:!w-44" />
        </a>

        {/* Right: Horizontal Navigation Links (always visible instead of 3-line hamburger) */}
        <nav
          aria-label="Primary Navigation"
          className="flex items-center gap-3 sm:gap-6 md:gap-8 lg:gap-10 overflow-x-auto"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                className={`relative text-[11px] sm:text-sm font-medium tracking-[0.03em] sm:tracking-[0.04em] transition-colors duration-200 whitespace-nowrap shrink-0 py-1.5 group ${
                  isActive
                    ? 'text-[#F3EBDD]'
                    : 'text-[#F3EBDD]/75 hover:text-[#F3EBDD]'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#D2B880] transition-all duration-200 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
