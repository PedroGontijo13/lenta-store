import { create } from "zustand";
import { persist } from "zustand/middleware";

const MAX_QUANTITY = 10;

const clamp = (quantity) => Math.max(1, Math.min(MAX_QUANTITY, quantity));

const useCart = create(
  persist(
    (set) => ({
      cart: [],
      hydrated: false,

      addItem: (product) =>
        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: clamp(item.quantity + 1) }
                  : item
              ),
            };
          }
          return { cart: [...state.cart, { ...product, quantity: 1 }] };
        }),

      addMissing: (products) =>
        set((state) => {
          const inCart = new Set(state.cart.map((item) => item.id));
          const missing = products
            .filter((product) => !inCart.has(product.id))
            .map((product) => ({ ...product, quantity: 1 }));
          return { cart: [...state.cart, ...missing] };
        }),

      setQuantity: (id, quantity) =>
        set((state) => ({
          cart:
            quantity < 1
              ? state.cart.filter((item) => item.id !== id)
              : state.cart.map((item) =>
                  item.id === id ? { ...item, quantity: clamp(quantity) } : item
                ),
        })),

      removeItem: (id) =>
        set((state) => ({ cart: state.cart.filter((item) => item.id !== id) })),

      emptyCart: () => set({ cart: [] }),
    }),
    {
      name: "lenta-cart",
      version: 1,
      partialize: (state) => ({ cart: state.cart }),
      // Rehydrated from an effect (see CartHydrator) so the first client
      // render matches the server HTML.
      skipHydration: true,
    }
  )
);

export const MAX_ITEM_QUANTITY = MAX_QUANTITY;
export const cartCount = (cart) =>
  cart.reduce((total, item) => total + item.quantity, 0);
export const cartTotal = (cart) =>
  cart.reduce((total, item) => total + item.amount * item.quantity, 0);

export default useCart;
