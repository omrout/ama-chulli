import type { ServiceablePinInfo } from '../types';

/**
 * Central Business Configuration for AMA CHULLI (ଆମ ଚୁଲି).
 * Edit this file to update WhatsApp ordering number, contact placeholders,
 * delivery charges, tax rates, minimum order amount, and serviceable PIN codes.
 */
export const BUSINESS_CONFIG = {
  brand: {
    name: 'AMA CHULLI',
    odiaName: 'ଆମ ଚୁଲି',
    tagline: 'The Taste of Our Roots.',
    odiaTagline: 'ଆମ ମାଟିର ସ୍ୱାଦ, ଆମ ଚୁଲିରୁ।',
    footerTagline: 'ଆମ ଚୁଲି – The Taste of Our Roots.',
    shortDescription:
      'A homestyle Odia cloud kitchen bringing authentic Odisha flavours, traditional recipes, and earthen chulha warmth fresh to your table.',
  },

  /**
   * IMPORTANT: Replace whatsappNumber with your active WhatsApp Business number
   * including country code without '+' or spaces (e.g. '919876543210').
   * Placeholder is used until configured by the business owner.
   */
  whatsapp: {
    phoneNumber: '919110416677',
    displayPlaceholder: '+91 91104 16677',
    isConfigured: true,
  },

  contact: {
    phoneDisplay: '+91 91104 16677',
    email: 'orders@amachulli-placeholder.example',
    kitchenAddress: 'Cloud Kitchen Hub – Configure Locality & Street Address, Bhubaneswar, Odisha',
    operatingHours: 'Lunch: 11:30 AM – 3:30 PM | Dinner: 7:00 PM – 10:30 PM (Daily)',
    instagramHandle: '@amachulli.kitchen',
    instagramUrl: '#instagram-placeholder',
  },

  delivery: {
    /** Configurable estimated delivery window */
    estimatedDeliveryTime: '35–45 mins',
    /** Configurable minimum order amount in INR (before taxes & delivery) */
    minimumOrderAmount: 199,
    /** Configurable standard delivery fee in INR */
    deliveryCharge: 40,
    /** Configurable free delivery threshold in INR (set to Infinity to always charge delivery) */
    freeDeliveryAbove: 699,
    /** Configurable GST / applicable tax rate (%) */
    taxRatePercent: 5,
    /** Local cloud kitchen delivery zone note (never claims nationwide delivery) */
    coverageNote:
      'We currently deliver fresh hot meals within Bhubaneswar and nearby local Odisha neighbourhoods around our cloud kitchen.',
    /** Configurable local PIN code prefixes (e.g. 751xxx Bhubaneswar, 752xxx Khordha, 753xxx Cuttack) */
    serviceablePinPrefixes: ['751', '752', '753'],
    /** Configurable list of named serviceable local PIN codes */
    serviceablePinCodes: [
      { pinCode: '751001', areaName: 'Unit 1 / Bapuji Nagar / Master Canteen' },
      { pinCode: '751002', areaName: 'Unit 2 / Ashok Nagar / Station Square' },
      { pinCode: '751003', areaName: 'Unit 3 / Kharavela Nagar' },
      { pinCode: '751006', areaName: 'Laxmi Sagar / Jharpada' },
      { pinCode: '751007', areaName: 'Saheed Nagar / Vani Vihar' },
      { pinCode: '751010', areaName: 'Rasulgarh / Mancheswar' },
      { pinCode: '751012', areaName: 'Nayapalli / Jayadev Vihar' },
      { pinCode: '751013', areaName: 'Jayadev Vihar / Acharya Vihar' },
      { pinCode: '751014', areaName: 'Old Town / Lewis Road / Samantarapur' },
      { pinCode: '751015', areaName: 'IRC Village / Nayapalli' },
      { pinCode: '751016', areaName: 'Chandrasekharpur / Sailashree Vihar' },
      { pinCode: '751024', areaName: 'Patia / KIIT Square' },
    ] as ServiceablePinInfo[],
  },

  payment: {
    codAvailable: true,
    upiPlaceholderId: 'amachulli@upi-placeholder',
    upiNote: 'UPI payment integration ready — pay via UPI or confirm via WhatsApp.',
  },

  pricing: {
    currencySymbol: '₹',
    currencyCode: 'INR',
    isSamplePricing: true,
    notice: 'Sample pricing configured for MVP preview. Edit prices anytime in src/data/menu.ts.',
  },
} as const;
