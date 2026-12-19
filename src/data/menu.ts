export interface MenuItem {
  name: string;
  price: string;
  note?: string;
}

export interface MenuCategory {
  id: string;
  column: 'left' | 'right';
  number: string;
  title: string;
  iconKey:
    | 'hot-cup'
    | 'sparkles-coffee'
    | 'cold-glass'
    | 'milk'
    | 'tall-cup'
    | 'take-away'
    | 'cold-brew'
    | 'snacks'
    | 'water';
  items: MenuItem[];
  verificationNotice: string;
}

/**
 * Source-of-truth structure for THE RISE UP MENU.
 * All 9 categories follow the exact two-column specification.
 * Item names and prices are intentionally left empty for direct verification
 * against the business owner's original counter menu board photograph.
 */
export const MENU_CATEGORIES: MenuCategory[] = [
  // LEFT COLUMN
  {
    id: 'hot-regular',
    column: 'left',
    number: '01',
    title: 'HOT – Regular',
    iconKey: 'hot-cup',
    items: [],
    verificationNotice:
      'Menu items & prices awaiting verification from the original café menu board.',
  },
  {
    id: 'hot-flavoured',
    column: 'left',
    number: '02',
    title: 'HOT – Flavoured Coffee',
    iconKey: 'sparkles-coffee',
    items: [],
    verificationNotice:
      'Flavoured hot coffee varieties & prices awaiting verification from the original menu board.',
  },
  {
    id: 'cold-flavoured',
    column: 'left',
    number: '03',
    title: 'COLD – Flavoured Coffee',
    iconKey: 'cold-glass',
    items: [],
    verificationNotice:
      'Chilled flavoured coffee selections & prices awaiting verification from the original menu board.',
  },
  {
    id: 'cold-badam-milk',
    column: 'left',
    number: '04',
    title: 'COLD – Badam Milk',
    iconKey: 'milk',
    items: [],
    verificationNotice:
      'Chilled badam milk selection & pricing awaiting verification from the original menu board.',
  },
  {
    id: 'hot-large',
    column: 'left',
    number: '05',
    title: 'HOT – Large',
    iconKey: 'tall-cup',
    items: [],
    verificationNotice:
      'Large hot beverage servings & prices awaiting verification from the original menu board.',
  },

  // RIGHT COLUMN
  {
    id: 'take-away',
    column: 'right',
    number: '06',
    title: 'TAKE AWAY',
    iconKey: 'take-away',
    items: [],
    verificationNotice:
      'Take-away beverages, coffee powder packs & prices awaiting verification from the original menu board.',
  },
  {
    id: 'cold-brew-coffee',
    column: 'right',
    number: '07',
    title: 'COLD BREW COFFEE',
    iconKey: 'cold-brew',
    items: [],
    verificationNotice:
      'Cold brew coffee selections & prices awaiting verification from the original menu board.',
  },
  {
    id: 'snacks',
    column: 'right',
    number: '08',
    title: 'SNACKS',
    iconKey: 'snacks',
    items: [],
    verificationNotice:
      'Café snacks & baked accompaniment prices awaiting verification from the original menu board.',
  },
  {
    id: 'mineral-water',
    column: 'right',
    number: '09',
    title: 'MINERAL WATER',
    iconKey: 'water',
    items: [],
    verificationNotice:
      'Packaged mineral water sizes & MRP awaiting verification from the original menu board.',
  },
];
