import React from 'react';
import { Coffee, MessageCircle, Navigation, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/brandInfo';

export const FloatingActions: React.FC = () => {
  return (
    <>
      {/* Desktop: Discreet Floating Quick-Contact Rail */}
      <aside
        aria-label="Quick contact actions"
        className="hidden lg:flex fixed right-6 bottom-6 z-40 flex-col bg-[#1C100C]/95 backdrop-blur-md border border-[#B99A5B]/35 shadow-xl shadow-black/40"
      >
        <a
          href={BRAND_INFO.phoneHref}
          aria-label="Call Rise Up Coffee Shop"
          title={`Call ${BRAND_INFO.phoneDisplay}`}
          className="w-12 h-12 flex items-center justify-center text-[#F3EBDD]/85 hover:bg-[#B99A5B] hover:text-[#120E0B] border-b border-[#B99A5B]/20 transition-colors"
        >
          <Phone className="w-4 h-4" />
        </a>
        <a
          href={BRAND_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Message on WhatsApp"
          title="WhatsApp Us"
          className="w-12 h-12 flex items-center justify-center text-[#F3EBDD]/85 hover:bg-[#B99A5B] hover:text-[#120E0B] border-b border-[#B99A5B]/20 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
        </a>
        <a
          href={BRAND_INFO.googleDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get Directions on Google Maps"
          title="Get Directions"
          className="w-12 h-12 flex items-center justify-center text-[#F3EBDD]/85 hover:bg-[#B99A5B] hover:text-[#120E0B] transition-colors"
        >
          <Navigation className="w-4 h-4" />
        </a>
      </aside>

      {/* Mobile: Compact Action Dock (56px height, respects 15% mobile sticky cap) */}
      <nav
        aria-label="Mobile quick actions"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#1C100C]/98 backdrop-blur-md border-t border-[#B99A5B]/35 grid grid-cols-4"
      >
        <a
          href={BRAND_INFO.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-[0.12em] font-medium text-[#F3EBDD]/90 hover:text-[#B99A5B] border-r border-[#B99A5B]/15"
        >
          <Phone className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={BRAND_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-[0.12em] font-medium text-[#F3EBDD]/90 hover:text-[#B99A5B] border-r border-[#B99A5B]/15"
        >
          <MessageCircle className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <a
          href={BRAND_INFO.googleDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-[0.12em] font-medium text-[#F3EBDD]/90 hover:text-[#B99A5B] border-r border-[#B99A5B]/15"
        >
          <Navigation className="w-4 h-4 text-[#B99A5B]" aria-hidden="true" />
          <span>Directions</span>
        </a>
        <a
          href="#menu"
          className="flex flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-[0.12em] font-medium text-[#120E0B] bg-[#B99A5B]"
        >
          <Coffee className="w-4 h-4" aria-hidden="true" />
          <span>Menu</span>
        </a>
      </nav>
    </>
  );
};
