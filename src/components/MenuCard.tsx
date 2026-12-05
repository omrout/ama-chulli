import { Minus, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import type { MenuItem } from '../types';
import { formatInr } from '../utils/orderUtils';
import { VegBadge } from './VegBadge';

interface MenuCardProps {
  item: MenuItem;
  highlightTag?: string;
}

export function MenuCard({ item, highlightTag }: MenuCardProps) {
  const { addToCart, incrementItem, decrementItem, getItemQuantity } = useCart();
  const cartQuantity = getItemQuantity(item.id);
  const [selectedQty, setSelectedQty] = useState(1);

  const badgeText =
    highlightTag ??
    (item.isBestseller ? 'Bestseller' : item.isTodaysSpecial ? "Today's Special" : undefined);

  const handleAdd = () => {
    addToCart(item, selectedQty);
    setSelectedQty(1);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#29251F]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A8492D]/30 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4E6D2]">
        <img
          src={item.image}
          alt={`${item.name} (${item.odiaName})`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#29251F]/40 via-transparent to-transparent opacity-60" />

        <div className="absolute top-3 left-3 flex items-center gap-2">
          <VegBadge type={item.dietary} />
          {badgeText && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#29251F]/90 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-[#D9A441] backdrop-blur-sm">
              <Sparkles className="h-3 w-3" />
              {badgeText}
            </span>
          )}
        </div>

        <span className="absolute right-3 bottom-3 rounded-md bg-[#FFF6E9]/95 px-2.5 py-1 text-xs font-semibold text-[#29251F] shadow-sm backdrop-blur-sm">
          {item.servingNote}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-[#29251F]">{item.name}</h3>
            <p className="font-odia text-sm font-medium text-[#A8492D]">{item.odiaName}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-extrabold text-[#29251F]">
              {formatInr(item.samplePriceInr)}
            </p>
            <span className="block text-[10px] font-medium tracking-wide text-[#645B50] uppercase">
              Sample Price
            </span>
          </div>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#645B50]">
          {item.description}
        </p>

        <div className="mt-5 border-t border-[#29251F]/8 pt-4">
          {cartQuantity > 0 ? (
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-[#526B42]">
                In Cart: {cartQuantity}
              </span>
              <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#A8492D] bg-[#FFF6E9]">
                <button
                  type="button"
                  onClick={() => decrementItem(item.id)}
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="flex h-9 w-9 items-center justify-center text-[#A8492D] transition hover:bg-[#A8492D] hover:text-white"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[2.25rem] text-center text-sm font-bold text-[#29251F]">
                  {cartQuantity}
                </span>
                <button
                  type="button"
                  onClick={() => incrementItem(item.id)}
                  aria-label={`Increase quantity of ${item.name}`}
                  className="flex h-9 w-9 items-center justify-center text-[#A8492D] transition hover:bg-[#A8492D] hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <div
                className="inline-flex items-center rounded-lg border border-[#29251F]/15 bg-[#FFF6E9]/70"
                aria-label={`Quantity selector for ${item.name}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedQty((q) => Math.max(1, q - 1))}
                  aria-label={`Decrease initial quantity of ${item.name}`}
                  className="flex h-9 w-8 items-center justify-center text-[#29251F] transition hover:text-[#A8492D]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[1.75rem] text-center text-sm font-bold text-[#29251F]">
                  {selectedQty}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedQty((q) => Math.min(20, q + 1))}
                  aria-label={`Increase initial quantity of ${item.name}`}
                  className="flex h-9 w-8 items-center justify-center text-[#29251F] transition hover:text-[#A8492D]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#A8492D] px-4 py-2.5 text-sm font-semibold text-[#FFF6E9] shadow-sm transition hover:bg-[#8A3A22] active:scale-[0.99]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
