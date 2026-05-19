"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { itemSignature, type CartItem, type CartState } from "./model";

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      add: (item: CartItem) =>
        set((state) => {
          const sig = itemSignature(item);
          const idx = state.items.findIndex((i) => itemSignature(i) === sig);
          if (idx >= 0) {
            const next = [...state.items];
            next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
            return { items: next };
          }
          return { items: [...state.items, item] };
        }),
      remove: (productId, signature) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && itemSignature(i) === signature),
          ),
        })),
      updateQty: (productId, signature, qty) =>
        set((state) => ({
          items: state.items
            .map((i) =>
              i.productId === productId && itemSignature(i) === signature
                ? { ...i, qty: Math.max(0, qty) }
                : i,
            )
            .filter((i) => i.qty > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "skywood-cart",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
