import type { MenuItem } from '../types';
import { assetUrl } from '../utils/assetUrl';

/**
 * Centralised Menu Data for AMA CHULLI (ଆମ ଚୁଲି).
 *
 * IMPORTANT: All prices (`samplePriceInr`) are editable sample MVP prices.
 * Update prices, descriptions, or availability flags (`isBestseller`,
 * `isTodaysSpecial`, `isCustomerFavourite`) here before going live.
 */
export const MENU_ITEMS: MenuItem[] = [
  // Category A: Main Course
  {
    id: 'odia-mutton-curry',
    name: 'Odia Mutton Curry',
    odiaName: 'ଓଡ଼ିଆ ମାଂସ ଝୋଳ',
    category: 'main-course',
    dietary: 'non-veg',
    description: 'Traditional Odia-style mutton curry cooked with aromatic spices.',
    samplePriceInr: 349,
    servingNote: 'Serves 1–2 (450g)',
    image: assetUrl('/images/mutton-curry.jpg'),
    isBestseller: true,
    isTodaysSpecial: true,
    isCustomerFavourite: true,
    spiceLevel: 'Traditional Spiced',
  },
  {
    id: 'macha-besara',
    name: 'Macha Besara',
    odiaName: 'ମାଛ ବେସର',
    category: 'main-course',
    dietary: 'non-veg',
    description: 'Authentic Odia fish curry prepared with mustard paste and traditional spices.',
    samplePriceInr: 269,
    servingNote: 'Serves 1–2 (400g)',
    image: assetUrl('/images/macha-besara.jpg'),
    isBestseller: true,
    isTodaysSpecial: true,
    isCustomerFavourite: true,
    spiceLevel: 'Medium',
  },
  {
    id: 'chicken-curry',
    name: 'Chicken Curry',
    odiaName: 'କୁକୁଡ଼ା ଝୋଳ',
    category: 'main-course',
    dietary: 'non-veg',
    description: 'Homestyle chicken curry with rich Odia flavours.',
    samplePriceInr: 249,
    servingNote: 'Serves 1–2 (450g)',
    image: assetUrl('/images/chicken-curry.jpg'),
    isBestseller: false,
    isCustomerFavourite: true,
    spiceLevel: 'Traditional Spiced',
  },
  {
    id: 'dahi-baigana',
    name: 'Dahi Baigana',
    odiaName: 'ଦହି ବାଇଗଣ',
    category: 'main-course',
    dietary: 'veg',
    description: 'A delicious traditional preparation of brinjal with yoghurt and aromatic seasoning.',
    samplePriceInr: 159,
    servingNote: 'Serves 1–2 (300g)',
    image: assetUrl('/images/dahi-baigana.jpg'),
    isTodaysSpecial: true,
    isCustomerFavourite: true,
    spiceLevel: 'Mild',
  },
  {
    id: 'dalma-with-rice',
    name: 'Dalma with Rice',
    odiaName: 'ଡାଲମା ଓ ଭାତ',
    category: 'main-course',
    dietary: 'veg',
    description: "Odisha's iconic lentil and vegetable preparation served with steamed rice.",
    samplePriceInr: 189,
    servingNote: 'Full Meal Box',
    image: assetUrl('/images/dalma-rice.jpg'),
    isBestseller: true,
    isCustomerFavourite: true,
    spiceLevel: 'Mild',
  },

  // Category B: Beverages
  {
    id: 'chaas',
    name: 'Chaas',
    odiaName: 'ମସଲା ଛାସ୍',
    category: 'beverages',
    dietary: 'veg',
    description: 'Refreshing traditional spiced buttermilk.',
    samplePriceInr: 69,
    servingNote: '300 ml',
    image: assetUrl('/images/chaas.jpg'),
    spiceLevel: 'Mild',
  },
  {
    id: 'lassi',
    name: 'Lassi',
    odiaName: 'ଦହି ଲସି',
    category: 'beverages',
    dietary: 'veg',
    description: 'Thick, creamy and refreshing yoghurt-based drink.',
    samplePriceInr: 89,
    servingNote: '300 ml',
    image: assetUrl('/images/lassi.jpg'),
    isCustomerFavourite: true,
    spiceLevel: 'Mild',
  },
  {
    id: 'chilli-mango',
    name: 'Chilli Mango',
    odiaName: 'ଲଙ୍କା ଆମ୍ବ ପାନା',
    category: 'beverages',
    dietary: 'veg',
    description: 'A tangy and spicy mango refresher.',
    samplePriceInr: 99,
    servingNote: '300 ml',
    image: assetUrl('/images/chilli-mango.jpg'),
    isTodaysSpecial: true,
    spiceLevel: 'Medium',
  },
  {
    id: 'limbu-pani',
    name: 'Limbu Pani',
    odiaName: 'ଲେମ୍ବୁ ପାଣି',
    category: 'beverages',
    dietary: 'veg',
    description: 'Fresh Indian-style lemon water.',
    samplePriceInr: 59,
    servingNote: '300 ml',
    image: assetUrl('/images/limbu-pani.jpg'),
    spiceLevel: 'Mild',
  },
  {
    id: 'jaljira',
    name: 'Jaljira',
    odiaName: 'ଜଲଜିରା',
    category: 'beverages',
    dietary: 'veg',
    description: 'Traditional tangy and spicy Indian digestive drink.',
    samplePriceInr: 65,
    servingNote: '300 ml',
    image: assetUrl('/images/jaljira.jpg'),
    spiceLevel: 'Medium',
  },
];

/**
 * Special Traditional Odia Thali items for the featured Thali section.
 * Also uses editable sample pricing.
 */
export const THALI_SPECIALS: MenuItem[] = [
  {
    id: 'odia-veg-thali',
    name: 'Traditional Odia Veg Thali',
    odiaName: 'ପାରମ୍ପରିକ ଓଡ଼ିଆ ଶାକାହାରୀ ଥାଳି',
    category: 'thali',
    dietary: 'veg',
    description:
      'Steamed rice, comforting Dalma, Dahi Baigana, seasonal greens, crispy papad, and a glass of Chaas.',
    samplePriceInr: 259,
    servingNote: 'Complete Brass-Style Meal Box',
    image: assetUrl('/images/odia-thali.jpg'),
    isCustomerFavourite: true,
    spiceLevel: 'Mild',
  },
  {
    id: 'odia-nonveg-thali',
    name: 'Traditional Odia Mutton Thali',
    odiaName: 'ପାରମ୍ପରିକ ଓଡ଼ିଆ ମାଂସ ଥାଳି',
    category: 'thali',
    dietary: 'non-veg',
    description:
      'Steamed rice, Odia Mutton Curry, comforting Dalma, Dahi Baigana, seasonal greens, and crispy papad.',
    samplePriceInr: 419,
    servingNote: 'Feast Meal Box',
    image: assetUrl('/images/hero-odia-spread.jpg'),
    isBestseller: true,
    spiceLevel: 'Traditional Spiced',
  },
];

export const ALL_ORDERABLE_ITEMS: MenuItem[] = [...MENU_ITEMS, ...THALI_SPECIALS];

export const DEMO_TESTIMONIALS = [
  {
    id: 'demo-1',
    name: 'Subham Mohanty',
    location: 'Saheed Nagar',
    dishOrdered: 'Odia Mutton Curry & Dalma with Rice',
    quote:
      'The Mutton Curry tastes just like Sunday lunch at home in Cuttack. Balanced spices, tender meat, and the Dalma with steamed rice is pure comfort.',
    rating: 5,
    isDemo: true,
  },
  {
    id: 'demo-2',
    name: 'Ananya Patnaik',
    location: 'Jayadev Vihar',
    dishOrdered: 'Macha Besara & Dahi Baigana',
    quote:
      'Getting authentic mustard-paste Macha Besara from a cloud kitchen is rare. The tempering on the Dahi Baigana reminded me of my grandmother’s kitchen.',
    rating: 5,
    isDemo: true,
  },
  {
    id: 'demo-3',
    name: 'Debasis Tripathy',
    location: 'Patia',
    dishOrdered: 'Dalma with Rice & Chaas',
    quote:
      'Clean packaging, still piping hot on arrival, and genuinely homestyle without feeling overly oily. The spiced Chaas pairs wonderfully.',
    rating: 5,
    isDemo: true,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Is AMA CHULLI a dine-in restaurant or a cloud kitchen?',
    answer:
      'AMA CHULLI (ଆମ ଚୁଲି) is an authentic Odia cloud kitchen dedicated exclusively to fresh online ordering and local delivery, so every dish reaches you hot and thoughtfully packed.',
  },
  {
    question: 'Are your dishes cooked fresh per order?',
    answer:
      'Yes. We prepare our curries, Dalma, Dahi Baigana, and refreshing beverages fresh in small batches for each service window using traditional Odia recipes.',
  },
  {
    question: 'How do I place an order via WhatsApp?',
    answer:
      'Add your favourite dishes to your cart, go to Cart / Checkout, fill in your delivery details, and click "Order via WhatsApp". It automatically formats your itemised bill and delivery address into a ready-to-send WhatsApp message.',
  },
  {
    question: 'Do you deliver across the entire city or nationwide?',
    answer:
      'To preserve the warmth and freshness of homestyle Odia food, we deliver only within serviceable local PIN codes around our kitchen. You can check your PIN code right on our Home or Delivery section.',
  },
  {
    question: 'Are the prices shown on the menu final?',
    answer:
      'For this MVP release, the menu shows editable sample prices in INR (₹) configured in a central menu data file so the owner can adjust them easily.',
  },
];
