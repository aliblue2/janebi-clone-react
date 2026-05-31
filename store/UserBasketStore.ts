import { Product } from "@/types/product";
import { create } from "zustand";

export interface BasketItem {
  product: Product;
  count: number;
}

interface BasketStore {
  items: BasketItem[];
  setItesm: (items: BasketItem[]) => void;
  addToBasket: (product: Product) => void;
  decrementBasket: (product: Product) => void;
  removeFromBasket: (product: Product) => void;
  clearBasket: () => void;
}

export const useBasketStore = create<BasketStore>()((set) => ({
  items: [],
  addToBasket(product) {
    set((state) => {
      const existingItem = state.items.find(
        (item) => item.product.id === product.id,
      );

      if (existingItem) {
        return {
          items: state.items.map((item) => {
            return item.product.id === product.id
              ? { ...item, count: item.count + 1 }
              : item;
          }),
        };
      }

      return { items: [...state.items, { product, count: 1 }] };
    });
  },
  decrementBasket(product) {
    set((state) => {
      const existingItem = state.items.find(
        (item) => item.product.id === product.id,
      );

      if (!existingItem) {
        return state;
      }

      if (existingItem.count <= 1) {
        return {
          items: state.items.filter(
            (item) => item.product.id !== product.id,
          ),
        };
      }

      return {
        items: state.items.map((item) =>
          item.product.id === product.id
            ? { ...item, count: item.count - 1 }
            : item,
        ),
      };
    });
  },
  removeFromBasket(product) {
    set((state) => {
      return {
        items: state.items.filter((item) => item.product.id !== product.id),
      };
    });
  },

  clearBasket() {
    set({ items: [] });
  },
  setItesm(items) {
    set({ items });
  },
}));
