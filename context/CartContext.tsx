"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { PlanEntity } from "@/data/types";

/**
 * Cart row — central store for selections.
 * `id` uniquely identifies this line (same entityId may appear with different variants).
 */
export type CartLine = {
  id: string;
  entityId: string;
  name: string;
  price: number;
  quantity: number;
  selectedVariants?: Record<string, string>;
};

type CartContextValue = {
  cart: CartLine[];
  addToCart: (entity: PlanEntity, variants?: Record<string, string>) => void;
  /** Removes a single line by its cart line `id`. */
  removeFromCart: (cartLineId: string) => void;
  /** Adjusts quantity for the line identified by `cartLineId` (removes line if ≤ 0). */
  updateQuantity: (cartLineId: string, delta: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function variantsKey(v?: Record<string, string>): string {
  if (!v || Object.keys(v).length === 0) return "__none__";
  return Object.keys(v)
    .sort()
    .map((k) => `${k}:${v[k]}`)
    .join("|");
}

function newLineId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `line_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);

  const addToCart = useCallback(
    (entity: PlanEntity, variants?: Record<string, string>) => {
      const key = `${entity.id}|${variantsKey(variants)}`;
      setCart((prev) => {
        const idx = prev.findIndex(
          (l) => `${l.entityId}|${variantsKey(l.selectedVariants)}` === key,
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = {
            ...next[idx],
            quantity: next[idx].quantity + 1,
          };
          return next;
        }
        const line: CartLine = {
          id: newLineId(),
          entityId: entity.id,
          name: entity.name,
          price: entity.price,
          quantity: 1,
          ...(variants && Object.keys(variants).length > 0
            ? { selectedVariants: { ...variants } }
            : {}),
        };
        return [...prev, line];
      });
    },
    [],
  );

  const removeFromCart = useCallback((cartLineId: string) => {
    setCart((prev) => prev.filter((l) => l.id !== cartLineId));
  }, []);

  const updateQuantity = useCallback((cartLineId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((l) => {
          if (l.id !== cartLineId) return l;
          const nextQty = l.quantity + delta;
          return { ...l, quantity: nextQty };
        })
        .filter((l) => l.quantity > 0),
    );
  }, []);

  const value = useMemo(
    () => ({
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
    }),
    [cart, addToCart, removeFromCart, updateQuantity],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
