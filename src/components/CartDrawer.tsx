import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { useCart } from '../context/CartContext';
import { formatInr } from '../utils/orderUtils';
import { VegBadge } from './VegBadge';

export function CartDrawer() {
  const {
    items,
    totals,
    isCartDrawerOpen,
    closeCartDrawer,
    incrementItem,
    decrementItem,
    removeFromCart,
    clearCart,
  } = useCart();

  if (!isCartDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#29251F]/55 backdrop-blur-xs transition-opacity"
        onClick={closeCartDrawer}
      />

      {/* Drawer panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFF6E9] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#29251F]/10 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#A8492D]" />
            <h2 className="text-lg font-bold text-[#29251F]">Your Order Basket</h2>
          </div>
          <button
            type="button"
            onClick={closeCartDrawer}
            aria-label="Close cart drawer"
            className="rounded-lg p-1.5 text-[#645B50] transition hover:bg-[#F4E6D2] hover:text-[#29251F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4E6D2] text-[#A8492D]">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#29251F]">Your basket is empty</h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#645B50]">
                Explore authentic Odia curries, Dalma with Rice, and refreshing traditional drinks.
              </p>
              <Link
                to="/menu"
                onClick={closeCartDrawer}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#A8492D] px-5 py-2.5 text-sm font-semibold text-[#FFF6E9] transition hover:bg-[#8A3A22]"
              >
                Explore Menu
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {!totals.meetsMinimumOrder && (
                <div className="rounded-lg border border-[#D9A441]/50 bg-[#D9A441]/15 px-3.5 py-2.5 text-xs font-medium text-[#29251F]">
                  Add <strong>{formatInr(totals.amountToMinimum)}</strong> more to meet the minimum
                  order of {formatInr(BUSINESS_CONFIG.delivery.minimumOrderAmount)}.
                </div>
              )}

              <ul className="space-y-3">
                {items.map(({ item, quantity }) => (
                  <li
                    key={item.id}
                    className="flex gap-3.5 rounded-xl border border-[#29251F]/10 bg-white p-3.5 shadow-xs"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-lg object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <VegBadge type={item.dietary} />
                            <h3 className="text-sm font-bold text-[#29251F]">{item.name}</h3>
                          </div>
                          <p className="font-odia text-xs text-[#A8492D]">{item.odiaName}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="rounded p-1 text-[#645B50] transition hover:bg-[#F4E6D2] hover:text-[#A8492D]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#29251F]/15 bg-[#FFF6E9]">
                          <button
                            type="button"
                            onClick={() => decrementItem(item.id)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center text-[#29251F] hover:text-[#A8492D]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[1.5rem] text-center text-xs font-bold text-[#29251F]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => incrementItem(item.id)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center text-[#29251F] hover:text-[#A8492D]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-[#29251F]">
                          {formatInr(item.samplePriceInr * quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-semibold text-[#645B50] underline hover:text-[#A8492D]"
                >
                  Clear Basket
                </button>
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#29251F]/10 bg-white px-5 py-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#645B50]">
                <span>Subtotal</span>
                <span className="font-semibold text-[#29251F]">{formatInr(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#645B50]">
                <span>Delivery Charge</span>
                <span className="font-semibold text-[#29251F]">
                  {totals.deliveryCharge === 0 ? 'FREE' : formatInr(totals.deliveryCharge)}
                </span>
              </div>
              <div className="flex justify-between text-[#645B50]">
                <span>Taxes ({BUSINESS_CONFIG.delivery.taxRatePercent}%)</span>
                <span className="font-semibold text-[#29251F]">{formatInr(totals.taxAmount)}</span>
              </div>
              <div className="flex justify-between border-t border-[#29251F]/10 pt-2 text-base font-extrabold text-[#29251F]">
                <span>Grand Total</span>
                <span className="text-[#A8492D]">{formatInr(totals.grandTotal)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              onClick={closeCartDrawer}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#A8492D] px-5 py-3 text-sm font-bold text-[#FFF6E9] shadow-sm transition hover:bg-[#8A3A22]"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
