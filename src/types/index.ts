export type DishCategory = 'main-course' | 'pitha' | 'beverages' | 'thali';

export type DietaryType = 'veg' | 'non-veg';

export type MenuFilter = 'all' | 'non-veg' | 'veg' | 'pitha' | 'beverages';

export interface MenuItem {
  id: string;
  name: string;
  odiaName: string;
  category: DishCategory;
  dietary: DietaryType;
  description: string;
  /** Sample editable price in INR. Configure final prices in src/data/menu.ts */
  samplePriceInr: number;
  servingNote: string;
  image: string;
  isBestseller?: boolean;
  isTodaysSpecial?: boolean;
  isCustomerFavourite?: boolean;
  spiceLevel?: 'Mild' | 'Medium' | 'Traditional Spiced';
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  mobileNumber: string;
  deliveryAddress: string;
  landmark: string;
  pinCode: string;
  specialInstructions: string;
  paymentMethod: 'cod' | 'upi';
}

export interface OrderTotals {
  subtotal: number;
  deliveryCharge: number;
  taxAmount: number;
  grandTotal: number;
  meetsMinimumOrder: boolean;
  amountToMinimum: number;
  isFreeDelivery: boolean;
}

export interface ServiceablePinInfo {
  pinCode: string;
  areaName: string;
  estimatedTime?: string;
}

export interface PinCheckResult {
  isValidFormat: boolean;
  isServiceable: boolean;
  areaName?: string;
  estimatedTime: string;
  message: string;
}
