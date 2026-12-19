export interface BrandAssets {
  /**
   * Drop the official Rise Up Filter Coffee logo file into /public/assets/logo.png
   * and update customLogoUrl below to use it seamlessly across the site.
   */
  customLogoUrl: string | null;
  heroBackdrop: string;
  philosophyRoast: string;
  coldCoffee: string;
  coffeePowder: string;
  bakeryRefreshments: string;
  chikmagalurPlantation: string;
}

export const BRAND_INFO = {
  shopName: 'RISE UP COFFEE SHOP',
  brandIdentity: 'RISE UP FILTER COFFEE',
  primaryTagline: 'Banni Coffee Kudiyona.',
  secondarySlogan: 'RISE UP. WAKE UP TO THE REAL COFFEE.',
  finalStatement: 'AUTHENTIC COFFEE. TIMELESS EXPERIENCE.',
  heritageClaim: 'Expertise since 1938',
  addressLines: [
    'Rise Up Coffee Cafe,',
    'Indira Gandhi Road, Jyoti Nagar,',
    'Chikkamagaluru, Karnataka – 577101,',
    'India.',
  ],
  fullAddress:
    'Rise Up Coffee Cafe, Indira Gandhi Road, Jyoti Nagar, Chikkamagaluru, Karnataka – 577101, India',
  plusCode: '8QCC+9V, Chikkamagaluru, Karnataka',
  phoneDisplay: '+91 9739593657',
  phoneHref: 'tel:+919739593657',
  whatsappHref: 'https://wa.me/919739593657',
  openingHours: 'Every day, 7:00 AM – 10:00 PM',
  openingHoursUpper: 'EVERY DAY — 7:00 AM TO 10:00 PM',
  weeklyHoliday: 'None',
  googleRating: '4.7',
  googleReviewCount: '603',
  googleMapsUrl: 'https://maps.app.goo.gl/ZJuEwiVgpZqMug9n6?g_st=aw',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Rise+Up+Coffee+Cafe,+Indira+Gandhi+Road,+Jyoti+Nagar,+Chikkamagaluru,+Karnataka+577101,+India',
} as const;

export const BRAND_ASSETS: BrandAssets = {
  customLogoUrl: '/assets/aistudio/IMG-20261216-WA0023_b89d598a.jpg',
  heroBackdrop: '/src/assets/images/hero_filter_coffee_pouring_1797437545721.jpg',
  philosophyRoast: '/src/assets/images/philosophy_coffee_roast_1797437546212.jpg',
  coldCoffee: '/src/assets/images/category_cold_coffee_1797437546267.jpg',
  coffeePowder: '/src/assets/images/category_coffee_powder_1797437548591.jpg',
  bakeryRefreshments: '/src/assets/images/category_bakery_refreshments_1797437548026.jpg',
  chikmagalurPlantation: '/src/assets/images/story_chikmagalur_plantation_1797437547064.jpg',
};

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '#menu' },
  { label: 'Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
];
