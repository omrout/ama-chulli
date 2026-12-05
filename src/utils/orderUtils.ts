import { BUSINESS_CONFIG } from '../config/businessConfig';
import type { CartItem, CustomerDetails, OrderTotals, PinCheckResult } from '../types';

/**
 * Formats an integer/number amount in INR currency.
 */
export function formatInr(amount: number): string {
  return `${BUSINESS_CONFIG.pricing.currencySymbol}${amount.toLocaleString('en-IN', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

/**
 * Calculates cart subtotal, delivery charge, applicable tax, and grand total.
 */
export function calculateOrderTotals(items: CartItem[]): OrderTotals {
  const subtotal = items.reduce(
    (sum, entry) => sum + entry.item.samplePriceInr * entry.quantity,
    0,
  );

  if (items.length === 0 || subtotal === 0) {
    return {
      subtotal: 0,
      deliveryCharge: 0,
      taxAmount: 0,
      grandTotal: 0,
      meetsMinimumOrder: false,
      amountToMinimum: BUSINESS_CONFIG.delivery.minimumOrderAmount,
      isFreeDelivery: false,
    };
  }

  const { minimumOrderAmount, deliveryCharge: baseDeliveryCharge, freeDeliveryAbove, taxRatePercent } =
    BUSINESS_CONFIG.delivery;

  const isFreeDelivery = subtotal >= freeDeliveryAbove;
  const deliveryCharge = isFreeDelivery ? 0 : baseDeliveryCharge;
  const taxAmount = Math.round((subtotal * taxRatePercent) / 100);
  const grandTotal = subtotal + deliveryCharge + taxAmount;
  const meetsMinimumOrder = subtotal >= minimumOrderAmount;
  const amountToMinimum = Math.max(0, minimumOrderAmount - subtotal);

  return {
    subtotal,
    deliveryCharge,
    taxAmount,
    grandTotal,
    meetsMinimumOrder,
    amountToMinimum,
    isFreeDelivery,
  };
}

/**
 * Validates and checks PIN code serviceability against owner-configured PIN codes.
 */
export function checkPinCodeServiceability(rawPinCode: string): PinCheckResult {
  const cleaned = rawPinCode.trim();
  const isValidFormat = /^\d{6}$/.test(cleaned);
  const { estimatedDeliveryTime, serviceablePinCodes, serviceablePinPrefixes } =
    BUSINESS_CONFIG.delivery;

  if (!isValidFormat) {
    return {
      isValidFormat: false,
      isServiceable: false,
      estimatedTime: estimatedDeliveryTime,
      message: 'Please enter a valid 6-digit PIN code.',
    };
  }

  const match = serviceablePinCodes.find((entry) => entry.pinCode === cleaned);

  if (match) {
    return {
      isValidFormat: true,
      isServiceable: true,
      areaName: match.areaName,
      estimatedTime: match.estimatedTime ?? estimatedDeliveryTime,
      message: `Yes! We deliver to ${match.areaName} (${cleaned}) in ${match.estimatedTime ?? estimatedDeliveryTime}.`,
    };
  }

  const prefixMatch = serviceablePinPrefixes.some((prefix) => cleaned.startsWith(prefix));
  if (prefixMatch) {
    return {
      isValidFormat: true,
      isServiceable: true,
      areaName: 'Local Delivery Zone',
      estimatedTime: estimatedDeliveryTime,
      message: `Yes! We deliver to PIN code ${cleaned} in ${estimatedDeliveryTime}.`,
    };
  }

  return {
    isValidFormat: true,
    isServiceable: false,
    estimatedTime: estimatedDeliveryTime,
    message: `PIN code ${cleaned} is outside our standard local delivery zone. You can still confirm availability with us on WhatsApp.`,
  };
}

/**
 * Builds the plain-text WhatsApp order message containing customer details,
 * itemised quantities, pricing breakdown, and delivery address.
 */
export function buildWhatsAppOrderMessage(
  items: CartItem[],
  customer: CustomerDetails,
  totals: OrderTotals,
): string {
  const itemLines = items
    .map(
      ({ item, quantity }, idx) =>
        `${idx + 1}. ${item.name} (${item.odiaName}) x ${quantity} = ${formatInr(
          item.samplePriceInr * quantity,
        )}`,
    )
    .join('\n');

  const paymentLabel =
    customer.paymentMethod === 'upi' ? 'UPI Payment' : 'Cash on Delivery (COD)';

  const addressParts = [
    customer.deliveryAddress.trim(),
    customer.landmark.trim() ? `Landmark: ${customer.landmark.trim()}` : '',
    `PIN: ${customer.pinCode.trim()}`,
  ]
    .filter(Boolean)
    .join(', ');

  const lines = [
    `*New Order – ${BUSINESS_CONFIG.brand.name} (${BUSINESS_CONFIG.brand.odiaName})*`,
    `--------------------------------`,
    `*Customer:* ${customer.fullName.trim()}`,
    `*Mobile:* ${customer.mobileNumber.trim()}`,
    `*Delivery Address:* ${addressParts}`,
    customer.specialInstructions.trim()
      ? `*Special Instructions:* ${customer.specialInstructions.trim()}`
      : '',
    `*Payment Method:* ${paymentLabel}`,
    ``,
    `*Order Items:*`,
    itemLines,
    ``,
    `Subtotal: ${formatInr(totals.subtotal)}`,
    `Delivery Charge: ${totals.deliveryCharge === 0 ? 'FREE' : formatInr(totals.deliveryCharge)}`,
    `Taxes (${BUSINESS_CONFIG.delivery.taxRatePercent}%): ${formatInr(totals.taxAmount)}`,
    `*Grand Total: ${formatInr(totals.grandTotal)}*`,
  ].filter((line) => line !== '');

  return lines.join('\n');
}

/**
 * Generates the wa.me URL using the configurable WhatsApp business phone number.
 */
export function buildWhatsAppOrderUrl(
  items: CartItem[],
  customer: CustomerDetails,
  totals: OrderTotals,
): string {
  const message = buildWhatsAppOrderMessage(items, customer, totals);
  const sanitizedPhone = BUSINESS_CONFIG.whatsapp.phoneNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`;
}
