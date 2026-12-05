import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Copy,
  CreditCard,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Wallet,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { VegBadge } from '../components/VegBadge';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useCart } from '../context/CartContext';
import type { CustomerDetails } from '../types';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  checkPinCodeServiceability,
  formatInr,
} from '../utils/orderUtils';

const INITIAL_CUSTOMER: CustomerDetails = {
  fullName: '',
  mobileNumber: '',
  deliveryAddress: '',
  landmark: '',
  pinCode: '',
  specialInstructions: '',
  paymentMethod: 'cod',
};

export function CheckoutPage() {
  const { items, totals, incrementItem, decrementItem, removeFromCart, clearCart } = useCart();
  const [customer, setCustomer] = useState<CustomerDetails>(INITIAL_CUSTOMER);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [confirmedOrderMsg, setConfirmedOrderMsg] = useState<string | null>(null);
  const [confirmedWhatsAppUrl, setConfirmedWhatsAppUrl] = useState<string | null>(null);

  const pinStatus =
    customer.pinCode.length === 6 ? checkPinCodeServiceability(customer.pinCode) : null;

  const updateField = <K extends keyof CustomerDetails>(key: K, value: CustomerDetails[K]) => {
    setCustomer((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: Partial<Record<keyof CustomerDetails, string>> = {};
    if (!customer.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^\d{10}$/.test(customer.mobileNumber.trim())) {
      nextErrors.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (!customer.deliveryAddress.trim()) {
      nextErrors.deliveryAddress = 'Please enter your complete delivery address.';
    }
    if (!/^\d{6}$/.test(customer.pinCode.trim())) {
      nextErrors.pinCode = 'Please enter a valid 6-digit PIN code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm() || items.length === 0) return;

    const url = buildWhatsAppOrderUrl(items, customer, totals);
    const msg = buildWhatsAppOrderMessage(items, customer, totals);
    setConfirmedOrderMsg(msg);
    setConfirmedWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyPreview = async () => {
    if (!validateForm() || items.length === 0) return;
    const msg = buildWhatsAppOrderMessage(items, customer, totals);
    try {
      await navigator.clipboard.writeText(msg);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      setConfirmedOrderMsg(msg);
    }
  };

  if (confirmedOrderMsg) {
    return (
      <>
        <PageMeta
          title="Order Prepared for WhatsApp"
          description="Your AMA CHULLI order summary is ready to send via WhatsApp."
        />
        <section className="bg-earthen-texture py-16">
          <div className="mx-auto max-w-2xl px-4 sm:px-6">
            <div className="rounded-2xl border border-[#526B42]/30 bg-white p-6 shadow-md sm:p-8">
              <div className="flex items-center gap-3 text-[#526B42]">
                <CheckCircle2 className="h-8 w-8 shrink-0" />
                <div>
                  <h1 className="font-display text-2xl font-bold text-[#29251F]">
                    Order Ready for WhatsApp Confirmation
                  </h1>
                  <p className="text-sm text-[#645B50]">
                    If WhatsApp did not open automatically, click below or copy your order summary.
                  </p>
                </div>
              </div>

              <pre className="mt-6 overflow-x-auto rounded-xl border border-[#29251F]/10 bg-[#FFF6E9] p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#29251F]">
                {confirmedOrderMsg}
              </pre>

              <div className="mt-6 flex flex-wrap gap-3">
                {confirmedWhatsAppUrl && (
                  <a
                    href={confirmedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#526B42] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#526B42]/90"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open in WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setConfirmedOrderMsg(null);
                    setConfirmedWhatsAppUrl(null);
                  }}
                  className="rounded-lg border border-[#29251F]/20 px-4 py-3 text-sm font-semibold text-[#29251F] hover:bg-[#F4E6D2]"
                >
                  Clear Cart & Start New Order
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrderMsg(null);
                    setConfirmedWhatsAppUrl(null);
                  }}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-[#A8492D] hover:underline"
                >
                  Edit Order Details
                </button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageMeta
        title="Cart & Checkout – Order Authentic Odia Food"
        description="Review your AMA CHULLI basket, enter delivery details, and place your order via WhatsApp, Cash on Delivery, or UPI."
      />

      <section className="bg-[#29251F] py-12 text-[#FFF6E9]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl font-bold sm:text-4xl">Cart & Checkout</h1>
          <p className="mt-2 text-sm text-[#FFF6E9]/80">
            Review your items and confirm your delivery details to place your order via WhatsApp.
          </p>
        </div>
      </section>

      <section className="bg-earthen-texture py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {items.length === 0 ? (
            <div className="mx-auto max-w-lg rounded-2xl border border-[#29251F]/10 bg-white p-10 text-center shadow-xs">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F4E6D2] text-[#A8492D]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#29251F]">
                Your Cart is Empty
              </h2>
              <p className="mt-2 text-sm text-[#645B50]">
                Add authentic Odia curries, Dalma with Rice, or refreshing beverages from our menu
                to begin ordering.
              </p>
              <Link
                to="/menu"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#A8492D] px-6 py-3 text-sm font-bold text-[#FFF6E9] transition hover:bg-[#8A3A22]"
              >
                Browse Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left: Customer Form & Payment */}
              <form
                onSubmit={handleWhatsAppOrder}
                noValidate
                className="space-y-6 lg:col-span-7"
              >
                <div className="rounded-xl border border-[#29251F]/10 bg-white p-6 shadow-xs">
                  <h2 className="font-display text-xl font-bold text-[#29251F]">
                    1. Customer & Delivery Details
                  </h2>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-bold text-[#29251F]">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={customer.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="e.g. Subham Mohanty"
                        className="mt-1.5 w-full rounded-lg border border-[#29251F]/20 px-3.5 py-2.5 text-sm focus:border-[#A8492D] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-medium text-[#A8492D]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="block text-xs font-bold text-[#29251F]"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="mobileNumber"
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        required
                        value={customer.mobileNumber}
                        onChange={(e) =>
                          updateField('mobileNumber', e.target.value.replace(/\D/g, ''))
                        }
                        placeholder="10-digit mobile number"
                        className="mt-1.5 w-full rounded-lg border border-[#29251F]/20 px-3.5 py-2.5 text-sm focus:border-[#A8492D] focus:outline-none"
                      />
                      {errors.mobileNumber && (
                        <p className="mt-1 text-xs font-medium text-[#A8492D]">
                          {errors.mobileNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="deliveryAddress"
                      className="block text-xs font-bold text-[#29251F]"
                    >
                      Delivery Address *
                    </label>
                    <textarea
                      id="deliveryAddress"
                      rows={3}
                      required
                      value={customer.deliveryAddress}
                      onChange={(e) => updateField('deliveryAddress', e.target.value)}
                      placeholder="House/Flat No., Street, Colony / Locality"
                      className="mt-1.5 w-full rounded-lg border border-[#29251F]/20 px-3.5 py-2.5 text-sm focus:border-[#A8492D] focus:outline-none"
                    />
                    {errors.deliveryAddress && (
                      <p className="mt-1 text-xs font-medium text-[#A8492D]">
                        {errors.deliveryAddress}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="landmark" className="block text-xs font-bold text-[#29251F]">
                        Landmark
                      </label>
                      <input
                        id="landmark"
                        type="text"
                        value={customer.landmark}
                        onChange={(e) => updateField('landmark', e.target.value)}
                        placeholder="e.g. Near Temple / Park"
                        className="mt-1.5 w-full rounded-lg border border-[#29251F]/20 px-3.5 py-2.5 text-sm focus:border-[#A8492D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="pinCode" className="block text-xs font-bold text-[#29251F]">
                        PIN Code *
                      </label>
                      <input
                        id="pinCode"
                        type="text"
                        inputMode="numeric"
                        required
                        value={customer.pinCode}
                        onChange={(e) =>
                          updateField('pinCode', e.target.value.replace(/\D/g, '').slice(0, 6))
                        }
                        placeholder="6-digit PIN (e.g. 751007)"
                        className="mt-1.5 w-full rounded-lg border border-[#29251F]/20 px-3.5 py-2.5 text-sm focus:border-[#A8492D] focus:outline-none"
                      />
                      {errors.pinCode && (
                        <p className="mt-1 text-xs font-medium text-[#A8492D]">{errors.pinCode}</p>
                      )}
                    </div>
                  </div>

                  {pinStatus && (
                    <div
                      className={`mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                        pinStatus.isServiceable
                          ? 'bg-[#526B42]/10 text-[#526B42]'
                          : 'bg-[#A8492D]/10 text-[#A8492D]'
                      }`}
                    >
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{pinStatus.message}</span>
                    </div>
                  )}

                  <div className="mt-4">
                    <label
                      htmlFor="specialInstructions"
                      className="block text-xs font-bold text-[#29251F]"
                    >
                      Special Instructions
                    </label>
                    <input
                      id="specialInstructions"
                      type="text"
                      value={customer.specialInstructions}
                      onChange={(e) => updateField('specialInstructions', e.target.value)}
                      placeholder="Spice preference, cutlery request, or delivery gate note"
                      className="mt-1.5 w-full rounded-lg border border-[#29251F]/20 px-3.5 py-2.5 text-sm focus:border-[#A8492D] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Payment Options */}
                <div className="rounded-xl border border-[#29251F]/10 bg-white p-6 shadow-xs">
                  <h2 className="font-display text-xl font-bold text-[#29251F]">
                    2. Payment Method
                  </h2>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                        customer.paymentMethod === 'cod'
                          ? 'border-[#A8492D] bg-[#FFF6E9]'
                          : 'border-[#29251F]/15 hover:border-[#A8492D]/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={customer.paymentMethod === 'cod'}
                        onChange={() => updateField('paymentMethod', 'cod')}
                        className="mt-1 accent-[#A8492D]"
                      />
                      <div>
                        <div className="flex items-center gap-1.5 text-sm font-bold text-[#29251F]">
                          <Wallet className="h-4 w-4 text-[#A8492D]" />
                          Cash on Delivery
                        </div>
                        <p className="mt-1 text-xs text-[#645B50]">
                          Pay via cash or QR upon fresh doorstep delivery.
                        </p>
                      </div>
                    </label>

                    <label
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                        customer.paymentMethod === 'upi'
                          ? 'border-[#A8492D] bg-[#FFF6E9]'
                          : 'border-[#29251F]/15 hover:border-[#A8492D]/40'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="upi"
                        checked={customer.paymentMethod === 'upi'}
                        onChange={() => updateField('paymentMethod', 'upi')}
                        className="mt-1 accent-[#A8492D]"
                      />
                      <div>
                        <div className="flex items-center gap-1.5 text-sm font-bold text-[#29251F]">
                          <CreditCard className="h-4 w-4 text-[#A8492D]" />
                          UPI Payment (Ready)
                        </div>
                        <p className="mt-1 text-xs text-[#645B50]">
                          Integration-ready placeholder ({BUSINESS_CONFIG.payment.upiPlaceholderId}
                          ).
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* WhatsApp Ordering Action */}
                <div className="rounded-xl border border-[#526B42]/25 bg-white p-6 shadow-xs">
                  {!totals.meetsMinimumOrder && (
                    <div className="mb-4 flex items-center gap-2 rounded-lg bg-[#D9A441]/15 px-3.5 py-2.5 text-xs font-semibold text-[#29251F]">
                      <AlertCircle className="h-4 w-4 shrink-0 text-[#A8492D]" />
                      <span>
                        Minimum order amount is{' '}
                        {formatInr(BUSINESS_CONFIG.delivery.minimumOrderAmount)}. Add{' '}
                        {formatInr(totals.amountToMinimum)} more to unlock standard checkout.
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                      type="submit"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#526B42] px-6 py-3.5 text-sm font-bold text-[#FFF6E9] shadow-sm transition hover:bg-[#526B42]/90"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Order via WhatsApp ({formatInr(totals.grandTotal)})
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyPreview}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#29251F]/20 bg-[#FFF6E9] px-4 py-3.5 text-xs font-bold text-[#29251F] transition hover:bg-[#F4E6D2]"
                    >
                      <Copy className="h-4 w-4" />
                      {copiedMessage ? 'Copied!' : 'Copy Order Message'}
                    </button>
                  </div>

                  <p className="mt-3 text-xs text-[#645B50]">
                    WhatsApp target: <strong>{BUSINESS_CONFIG.whatsapp.displayPlaceholder}</strong>
                  </p>
                </div>
              </form>

              {/* Right: Order Summary */}
              <aside className="lg:col-span-5">
                <div className="sticky top-28 rounded-xl border border-[#29251F]/10 bg-white p-6 shadow-xs">
                  <div className="flex items-center justify-between border-b border-[#29251F]/10 pb-4">
                    <h2 className="font-display text-xl font-bold text-[#29251F]">Order Summary</h2>
                    <Link to="/menu" className="text-xs font-bold text-[#A8492D] hover:underline">
                      + Add More Items
                    </Link>
                  </div>

                  <ul className="mt-4 divide-y divide-[#29251F]/10">
                    {items.map(({ item, quantity }) => (
                      <li key={item.id} className="flex items-center gap-3 py-3.5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-lg object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <VegBadge type={item.dietary} />
                            <p className="truncate text-sm font-bold text-[#29251F]">{item.name}</p>
                          </div>
                          <p className="text-xs text-[#645B50]">
                            {formatInr(item.samplePriceInr)} each
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="inline-flex items-center rounded border border-[#29251F]/15 bg-[#FFF6E9]">
                            <button
                              type="button"
                              onClick={() => decrementItem(item.id)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-7 w-6 items-center justify-center text-[#29251F]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[1.25rem] text-center text-xs font-bold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => incrementItem(item.id)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-7 w-6 items-center justify-center text-[#29251F]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="min-w-[3.5rem] text-right text-sm font-bold text-[#29251F]">
                            {formatInr(item.samplePriceInr * quantity)}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1 text-[#645B50] hover:text-[#A8492D]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 space-y-2 border-t border-[#29251F]/10 pt-4 text-sm">
                    <div className="flex justify-between text-[#645B50]">
                      <span>Subtotal</span>
                      <span className="font-semibold text-[#29251F]">
                        {formatInr(totals.subtotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#645B50]">
                      <span>Delivery Charge</span>
                      <span className="font-semibold text-[#29251F]">
                        {totals.deliveryCharge === 0 ? 'FREE' : formatInr(totals.deliveryCharge)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#645B50]">
                      <span>Applicable Taxes ({BUSINESS_CONFIG.delivery.taxRatePercent}%)</span>
                      <span className="font-semibold text-[#29251F]">
                        {formatInr(totals.taxAmount)}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-[#29251F]/10 pt-3 text-lg font-extrabold text-[#29251F]">
                      <span>Grand Total</span>
                      <span className="text-[#A8492D]">{formatInr(totals.grandTotal)}</span>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
