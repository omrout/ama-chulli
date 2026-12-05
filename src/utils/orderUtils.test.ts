import { describe, expect, it } from 'vitest';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { MENU_ITEMS } from '../data/menu';
import type { CartItem, CustomerDetails } from '../types';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  calculateOrderTotals,
  checkPinCodeServiceability,
  formatInr,
} from './orderUtils';

describe('orderUtils', () => {
  it('formats INR currency cleanly', () => {
    expect(formatInr(349)).toBe('₹349');
    expect(formatInr(1250)).toBe('₹1,250');
  });

  it('returns zeroed totals for an empty cart', () => {
    const totals = calculateOrderTotals([]);
    expect(totals.subtotal).toBe(0);
    expect(totals.deliveryCharge).toBe(0);
    expect(totals.taxAmount).toBe(0);
    expect(totals.grandTotal).toBe(0);
    expect(totals.meetsMinimumOrder).toBe(false);
    expect(totals.amountToMinimum).toBe(BUSINESS_CONFIG.delivery.minimumOrderAmount);
  });

  it('calculates subtotal, delivery charge, tax, and grand total accurately', () => {
    const mutton = MENU_ITEMS.find((i) => i.id === 'odia-mutton-curry')!; // 349
    const chaas = MENU_ITEMS.find((i) => i.id === 'chaas')!; // 69
    const cart: CartItem[] = [
      { item: mutton, quantity: 1 },
      { item: chaas, quantity: 2 },
    ];
    // subtotal = 349 + 138 = 487
    const totals = calculateOrderTotals(cart);
    expect(totals.subtotal).toBe(487);
    expect(totals.deliveryCharge).toBe(BUSINESS_CONFIG.delivery.deliveryCharge);
    expect(totals.taxAmount).toBe(Math.round((487 * BUSINESS_CONFIG.delivery.taxRatePercent) / 100));
    expect(totals.grandTotal).toBe(487 + totals.deliveryCharge + totals.taxAmount);
    expect(totals.meetsMinimumOrder).toBe(true);
    expect(totals.isFreeDelivery).toBe(false);
  });

  it('waives delivery charge when subtotal meets free delivery threshold', () => {
    const mutton = MENU_ITEMS[0]; // 349
    const cart: CartItem[] = [{ item: mutton, quantity: 2 }]; // 698 -> check 3 qty = 1047
    const cartFree: CartItem[] = [{ item: mutton, quantity: 3 }];
    const totals = calculateOrderTotals(cartFree);
    expect(totals.isFreeDelivery).toBe(true);
    expect(totals.deliveryCharge).toBe(0);
    expect(calculateOrderTotals(cart).subtotal).toBe(698);
  });

  it('checks PIN code format and serviceability', () => {
    const invalid = checkPinCodeServiceability('7510');
    expect(invalid.isValidFormat).toBe(false);
    expect(invalid.isServiceable).toBe(false);

    const serviceable = checkPinCodeServiceability('751007');
    expect(serviceable.isValidFormat).toBe(true);
    expect(serviceable.isServiceable).toBe(true);
    expect(serviceable.areaName).toContain('Saheed Nagar');

    const localPrefix = checkPinCodeServiceability('751019');
    expect(localPrefix.isValidFormat).toBe(true);
    expect(localPrefix.isServiceable).toBe(true);

    const unserviceable = checkPinCodeServiceability('110001');
    expect(unserviceable.isValidFormat).toBe(true);
    expect(unserviceable.isServiceable).toBe(false);
  });

  it('generates a complete WhatsApp order message and URL', () => {
    const cart: CartItem[] = [
      { item: MENU_ITEMS[0], quantity: 2 },
      { item: MENU_ITEMS[4], quantity: 1 },
    ];
    const totals = calculateOrderTotals(cart);
    const customer: CustomerDetails = {
      fullName: 'Rakesh Sahoo',
      mobileNumber: '9876543210',
      deliveryAddress: 'Plot 42, Saheed Nagar',
      landmark: 'Near Puja Mandap',
      pinCode: '751007',
      specialInstructions: 'Less spicy please',
      paymentMethod: 'cod',
    };

    const msg = buildWhatsAppOrderMessage(cart, customer, totals);
    expect(msg).toContain('AMA CHULLI');
    expect(msg).toContain('Rakesh Sahoo');
    expect(msg).toContain('Odia Mutton Curry');
    expect(msg).toContain('x 2');
    expect(msg).toContain('Dalma with Rice');
    expect(msg).toContain('Plot 42, Saheed Nagar');
    expect(msg).toContain('751007');
    expect(msg).toContain('Cash on Delivery');
    expect(msg).toContain(formatInr(totals.grandTotal));

    const url = buildWhatsAppOrderUrl(cart, customer, totals);
    expect(url.startsWith(`https://wa.me/${BUSINESS_CONFIG.whatsapp.phoneNumber}?text=`)).toBe(
      true,
    );
  });
});
