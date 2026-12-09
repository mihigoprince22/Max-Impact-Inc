"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  ActivityCategory,
  CartItem,
  CurrencyCode,
  FulfillmentMethod,
  NavCollectionSlug,
  SizeOption,
  SwatchId,
  ThemeMode,
} from "@/types/store";
import { PROMO_CODE } from "@/data/catalog";

interface StorefrontState {
  // Hydration flag
  hydrated: boolean;
  setHydrated: (v: boolean) => void;

  // Theme state
  theme: ThemeMode;
  themeOverride: ThemeMode | null;
  setThemeState: (theme: ThemeMode, override: ThemeMode | null) => void;

  // Persisted shopping preferences & cart
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  toggleCurrency: () => void;

  cart: CartItem[];
  addToCart: (productId: string, swatchId: SwatchId, size: SizeOption, qty?: number) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  promoApplied: boolean;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;

  fulfillment: FulfillmentMethod;
  setFulfillment: (f: FulfillmentMethod) => void;
  deliveryNeighborhood: string;
  setDeliveryNeighborhood: (v: string) => void;

  // Transient UI & catalog filters
  activeActivity: ActivityCategory;
  setActiveActivity: (a: ActivityCategory) => void;
  activeSwatch: SwatchId | null;
  setActiveSwatch: (s: SwatchId | null) => void;
  activeCollection: NavCollectionSlug;
  setActiveCollection: (c: NavCollectionSlug) => void;
  wishlistOnly: boolean;
  setWishlistOnly: (v: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  resetCatalogFilters: () => void;

  // Drawers, popovers & modals
  isBagOpen: boolean;
  setBagOpen: (v: boolean) => void;
  isSearchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  isMobileNavOpen: boolean;
  setMobileNavOpen: (v: boolean) => void;
  isBrandStoryOpen: boolean;
  setBrandStoryOpen: (v: boolean) => void;
  activeLookbookId: string | null;
  setActiveLookbookId: (id: string | null) => void;

  // Preloader replay & toast
  preloaderReplayNonce: number;
  triggerPreloaderReplay: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

let toastTimer: ReturnType<typeof setTimeout> | null = null;

export const useStorefront = create<StorefrontState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      setHydrated: (v) => set({ hydrated: v }),

      theme: "light",
      themeOverride: null,
      setThemeState: (theme, themeOverride) => set({ theme, themeOverride }),

      currency: "RWF",
      setCurrency: (currency) => set({ currency }),
      toggleCurrency: () =>
        set((s) => ({ currency: s.currency === "RWF" ? "USD" : "RWF" })),

      cart: [],
      addToCart: (productId, swatchId, size, qty = 1) => {
        const key = `${productId}__${swatchId}__${size}`;
        set((state) => {
          const existing = state.cart.find((item) => item.key === key);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.key === key
                  ? { ...item, quantity: item.quantity + qty }
                  : item
              ),
            };
          }
          return {
            cart: [
              ...state.cart,
              { key, productId, swatchId, size, quantity: qty },
            ],
          };
        });
      },
      updateQuantity: (key, delta) =>
        set((state) => ({
          cart: state.cart
            .map((item) =>
              item.key === key
                ? { ...item, quantity: item.quantity + delta }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),
      removeFromCart: (key) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.key !== key),
        })),
      clearCart: () => set({ cart: [] }),

      wishlist: [],
      toggleWishlist: (productId) =>
        set((state) => {
          const exists = state.wishlist.includes(productId);
          return {
            wishlist: exists
              ? state.wishlist.filter((id) => id !== productId)
              : [...state.wishlist, productId],
          };
        }),

      promoApplied: false,
      applyPromoCode: (code) => {
        const normalized = code.trim().toUpperCase();
        if (normalized === PROMO_CODE) {
          set({ promoApplied: true });
          return true;
        }
        return false;
      },
      removePromoCode: () => set({ promoApplied: false }),

      fulfillment: "pickup",
      setFulfillment: (fulfillment) => set({ fulfillment }),
      deliveryNeighborhood: "",
      setDeliveryNeighborhood: (deliveryNeighborhood) =>
        set({ deliveryNeighborhood }),

      activeActivity: "All",
      setActiveActivity: (activeActivity) =>
        set({ activeActivity, wishlistOnly: false }),
      activeSwatch: null,
      setActiveSwatch: (activeSwatch) =>
        set({ activeSwatch, wishlistOnly: false }),
      activeCollection: "all",
      setActiveCollection: (activeCollection) =>
        set({ activeCollection, wishlistOnly: false }),
      wishlistOnly: false,
      setWishlistOnly: (wishlistOnly) => set({ wishlistOnly }),
      searchQuery: "",
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      resetCatalogFilters: () =>
        set({
          activeActivity: "All",
          activeSwatch: null,
          activeCollection: "all",
          wishlistOnly: false,
          searchQuery: "",
        }),

      isBagOpen: false,
      setBagOpen: (isBagOpen) => set({ isBagOpen }),
      isSearchOpen: false,
      setSearchOpen: (isSearchOpen) => set({ isSearchOpen }),
      isMobileNavOpen: false,
      setMobileNavOpen: (isMobileNavOpen) => set({ isMobileNavOpen }),
      isBrandStoryOpen: false,
      setBrandStoryOpen: (isBrandStoryOpen) => set({ isBrandStoryOpen }),
      activeLookbookId: null,
      setActiveLookbookId: (activeLookbookId) => set({ activeLookbookId }),

      preloaderReplayNonce: 0,
      triggerPreloaderReplay: () =>
        set((s) => ({ preloaderReplayNonce: s.preloaderReplayNonce + 1 })),
      toastMessage: null,
      showToast: (msg) => {
        if (toastTimer) clearTimeout(toastTimer);
        set({ toastMessage: msg });
        toastTimer = setTimeout(() => {
          if (get().toastMessage === msg) {
            set({ toastMessage: null });
          }
        }, 3400);
      },
    }),
    {
      name: "max-impact-storefront-v1",
      partialize: (state) => ({
        currency: state.currency,
        cart: state.cart,
        wishlist: state.wishlist,
        promoApplied: state.promoApplied,
        fulfillment: state.fulfillment,
        deliveryNeighborhood: state.deliveryNeighborhood,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);
