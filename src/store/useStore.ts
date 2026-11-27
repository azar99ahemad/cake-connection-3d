"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  CartItem,
  CustomCakeRequest,
  Order,
  Product,
  UserAccount,
} from "@/types/product";

interface StoreState {
  cart: CartItem[];
  wishlist: string[]; // product IDs
  user: UserAccount | null;
  orders: Order[];
  customRequests: CustomCakeRequest[];
  selectedPincode: string;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;

  addToCart: (item: Omit<CartItem, "id" | "quantity">, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  setPincode: (pincode: string) => void;

  signIn: (user: UserAccount) => void;
  signOut: () => void;

  addOrder: (order: Order) => void;
  addCustomRequest: (req: CustomCakeRequest) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      user: null,
      orders: [],
      customRequests: [],
      selectedPincode: "390011",
      isCartOpen: false,
      isSearchOpen: false,
      quickViewProduct: null,

      addToCart: (item, quantity = 1) => {
        const key = `${item.productId}__${item.variantId}__${item.cakeMessage || ""}`;
        const existing = get().cart.find((c) => c.id === key);
        if (existing) {
          set({
            cart: get().cart.map((c) =>
              c.id === key ? { ...c, quantity: c.quantity + quantity } : c
            ),
            isCartOpen: true,
          });
        } else {
          set({
            cart: [...get().cart, { ...item, id: key, quantity }],
            isCartOpen: true,
          });
        }
      },

      removeFromCart: (id) =>
        set({ cart: get().cart.filter((c) => c.id !== id) }),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          set({ cart: get().cart.filter((c) => c.id !== id) });
          return;
        }
        set({
          cart: get().cart.map((c) => (c.id === id ? { ...c, quantity } : c)),
        });
      },

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (productId) => {
        const exists = get().wishlist.includes(productId);
        set({
          wishlist: exists
            ? get().wishlist.filter((id) => id !== productId)
            : [...get().wishlist, productId],
        });
      },

      setCartOpen: (open) => set({ isCartOpen: open }),
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      setQuickViewProduct: (product) => set({ quickViewProduct: product }),
      setPincode: (pincode) => set({ selectedPincode: pincode }),

      signIn: (user) => set({ user }),
      signOut: () => set({ user: null }),

      addOrder: (order) =>
        set({ orders: [order, ...get().orders], cart: [] }),

      addCustomRequest: (req) =>
        set({ customRequests: [req, ...get().customRequests] }),
    }),
    {
      name: "cake-connection-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        user: state.user,
        orders: state.orders,
        customRequests: state.customRequests,
        selectedPincode: state.selectedPincode,
      }),
    }
  )
);
