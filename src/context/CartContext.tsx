import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, MenuItem, OrderTotals } from '../types';
import { calculateOrderTotals } from '../utils/orderUtils';

interface CartContextValue {
  items: CartItem[];
  totals: OrderTotals;
  totalItemCount: number;
  isCartDrawerOpen: boolean;
  openCartDrawer: () => void;
  closeCartDrawer: () => void;
  addToCart: (item: MenuItem, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  incrementItem: (itemId: string) => void;
  decrementItem: (itemId: string) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  getItemQuantity: (itemId: string) => number;
}

const CART_STORAGE_KEY = 'ama_chulli_cart_v1';

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadStoredCart(): CartItem[] {
  if (typeof window === 'undefined' || !window.localStorage || typeof window.localStorage.getItem !== 'function') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        Boolean(entry && entry.item && typeof entry.item.id === 'string' && entry.quantity > 0),
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadStoredCart);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage && typeof window.localStorage.setItem === 'function') {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const addToCart = (item: MenuItem, quantity = 1) => {
    if (quantity <= 0) return;
    setItems((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + quantity } : entry,
        );
      }
      return [...prev, { item, quantity }];
    });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems((prev) =>
      prev.map((entry) => (entry.item.id === itemId ? { ...entry, quantity } : entry)),
    );
  };

  const incrementItem = (itemId: string) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId ? { ...entry, quantity: entry.quantity + 1 } : entry,
      ),
    );
  };

  const decrementItem = (itemId: string) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId ? { ...entry, quantity: entry.quantity - 1 } : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  };

  const removeFromCart = (itemId: string) => {
    setItems((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const getItemQuantity = (itemId: string) => {
    return items.find((entry) => entry.item.id === itemId)?.quantity ?? 0;
  };

  const totals = useMemo(() => calculateOrderTotals(items), [items]);

  const totalItemCount = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items],
  );

  const value: CartContextValue = {
    items,
    totals,
    totalItemCount,
    isCartDrawerOpen,
    openCartDrawer: () => setIsCartDrawerOpen(true),
    closeCartDrawer: () => setIsCartDrawerOpen(false),
    addToCart,
    updateQuantity,
    incrementItem,
    decrementItem,
    removeFromCart,
    clearCart,
    getItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
