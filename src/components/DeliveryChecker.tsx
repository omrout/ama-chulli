import { CheckCircle2, Clock, IndianRupee, MapPin, Truck, XCircle } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import type { PinCheckResult } from '../types';
import { checkPinCodeServiceability, formatInr } from '../utils/orderUtils';

export function DeliveryChecker() {
  const [pinInput, setPinInput] = useState('');
  const [result, setResult] = useState<PinCheckResult | null>(null);

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(checkPinCodeServiceability(pinInput));
  };

  const handleQuickPin = (pin: string) => {
    setPinInput(pin);
    setResult(checkPinCodeServiceability(pin));
  };

  const { estimatedDeliveryTime, minimumOrderAmount, deliveryCharge, serviceablePinCodes, coverageNote } =
    BUSINESS_CONFIG.delivery;

  return (
    <section
      id="delivery-info"
      className="border-y border-[#29251F]/10 bg-[#F4E6D2]/60 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A8492D]/10 px-3 py-1 text-xs font-bold tracking-wider text-[#A8492D] uppercase">
              <MapPin className="h-3.5 w-3.5" />
              Local Cloud Kitchen Delivery
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#29251F] sm:text-4xl">
              Check Delivery in Your Neighbourhood
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#645B50]">{coverageNote}</p>

            <form onSubmit={handleCheck} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <MapPin className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#645B50]" />
                <input
                  type="text"
                  inputMode="numeric"
                  value={pinInput}
                  onChange={(e) => {
                    const next = e.target.value.replace(/\D/g, '').slice(0, 6);
                    setPinInput(next);
                    if (next.length === 6) {
                      setResult(checkPinCodeServiceability(next));
                    } else {
                      setResult(null);
                    }
                  }}
                  placeholder="Enter 6-digit PIN code (e.g. 751007)"
                  aria-label="Enter 6-digit PIN code"
                  className="w-full rounded-lg border border-[#29251F]/20 bg-white py-3 pr-4 pl-10 text-sm font-medium text-[#29251F] placeholder:text-[#645B50]/70 focus:border-[#A8492D] focus:ring-2 focus:ring-[#A8492D]/20 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#A8492D] px-6 py-3 text-sm font-semibold text-[#FFF6E9] shadow-sm transition hover:bg-[#8A3A22]"
              >
                Check Serviceability
              </button>
            </form>

            {result && (
              <div
                role="status"
                className={`mt-4 flex items-start gap-3 rounded-lg border p-4 text-sm ${
                  result.isServiceable
                    ? 'border-[#526B42]/40 bg-[#526B42]/10 text-[#29251F]'
                    : 'border-[#A8492D]/40 bg-[#A8492D]/10 text-[#29251F]'
                }`}
              >
                {result.isServiceable ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#526B42]" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#A8492D]" />
                )}
                <div>
                  <p className="font-semibold">{result.message}</p>
                  {result.isServiceable && (
                    <p className="mt-1 text-xs text-[#645B50]">
                      Minimum order {formatInr(minimumOrderAmount)} • Delivery fee{' '}
                      {formatInr(deliveryCharge)}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="mt-5">
              <p className="text-xs font-semibold tracking-wide text-[#645B50] uppercase">
                Sample Configurable PIN Codes:
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {serviceablePinCodes.slice(0, 6).map((entry) => (
                  <button
                    key={entry.pinCode}
                    type="button"
                    onClick={() => handleQuickPin(entry.pinCode)}
                    className="rounded-md border border-[#29251F]/15 bg-white px-2.5 py-1 text-xs font-semibold text-[#29251F] transition hover:border-[#A8492D] hover:text-[#A8492D]"
                  >
                    {entry.pinCode}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
            <div className="flex items-start gap-4 rounded-xl border border-[#29251F]/10 bg-white p-5 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#A8492D]/10 text-[#A8492D]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#645B50] uppercase">
                  Estimated Delivery Time
                </p>
                <p className="mt-1 text-xl font-bold text-[#29251F]">{estimatedDeliveryTime}</p>
                <p className="mt-0.5 text-xs text-[#645B50]">
                  Freshly prepared after you place your order.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-[#29251F]/10 bg-white p-5 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#D9A441]/15 text-[#A8492D]">
                <IndianRupee className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#645B50] uppercase">
                  Minimum Order Amount
                </p>
                <p className="mt-1 text-xl font-bold text-[#29251F]">
                  {formatInr(minimumOrderAmount)}
                </p>
                <p className="mt-0.5 text-xs text-[#645B50]">
                  Owner-configurable in businessConfig.ts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-xl border border-[#29251F]/10 bg-white p-5 shadow-xs">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#526B42]/12 text-[#526B42]">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#645B50] uppercase">
                  Delivery Charge
                </p>
                <p className="mt-1 text-xl font-bold text-[#29251F]">
                  {formatInr(deliveryCharge)}
                </p>
                <p className="mt-0.5 text-xs text-[#645B50]">
                  Complimentary delivery on orders of {formatInr(BUSINESS_CONFIG.delivery.freeDeliveryAbove)}+.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
