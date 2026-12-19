import React from 'react';
import { ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, NAV_LINKS } from '../data/brandInfo';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#120E0B] text-[#F3EBDD] pt-20 pb-24 lg:pb-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#B99A5B]/20">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="footer" />
            <div className="pt-2 space-y-1.5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B99A5B] font-semibold">
                {BRAND_INFO.shopName} &middot; {BRAND_INFO.brandIdentity}
              </p>
              <p className="font-serif text-2xl text-[#F3EBDD]">
                {BRAND_INFO.primaryTagline}
              </p>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D2B880]">
                {BRAND_INFO.secondarySlogan}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#B99A5B] font-semibold mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[...NAV_LINKS, { label: 'Reviews', href: '#reviews' }].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#F3EBDD]/80 hover:text-[#B99A5B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.22em] text-[#B99A5B] font-semibold mb-5">
              Contact &amp; Hours
            </h3>
            <p className="text-sm text-[#F3EBDD]/80 leading-relaxed">
              {BRAND_INFO.fullAddress}
            </p>
            <p className="text-sm text-[#F3EBDD]/80">
              <span className="text-[#B99A5B]">Hours:</span> {BRAND_INFO.openingHours}
            </p>
            <div className="pt-1 flex flex-col gap-2.5 text-sm">
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-2 text-[#D2B880] hover:text-[#F3EBDD] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
              <a
                href={BRAND_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#F3EBDD]/80 hover:text-[#B99A5B] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
                <span>WhatsApp Rise Up Coffee Cafe</span>
              </a>
              <a
                href={BRAND_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#F3EBDD]/80 hover:text-[#B99A5B] transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
                <span>Google Business Profile</span>
              </a>
            </div>
          </div>
        </div>

        {/* Final Brand Statement */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-xs uppercase tracking-[0.24em] text-[#B99A5B] font-medium">
            {BRAND_INFO.finalStatement}
          </p>
          <p className="text-xs text-[#F3EBDD]/55">
            &copy; {new Date().getFullYear()} {BRAND_INFO.shopName}. Chikkamagaluru.
          </p>
        </div>
      </div>
    </footer>
  );
};
