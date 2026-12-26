"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/data/products";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  oldPrice: number;
  size: string;
  colour: string;
  dispatchType: Product["dispatchType"];
  quantity: number;
}

interface StoreContextValue {
  hydrated: boolean;
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  subtotal: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  announcement: string;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  addToCart: (product: Product, size: string, quantity?: number) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isWishlisted: (productId: string) => boolean;
}

const CART_KEY = "kaveri-loom-cart-v1";
const WISHLIST_KEY = "kaveri-loom-wishlist-v1";

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const rawCart = window.localStorage.getItem(CART_KEY);
      const rawWish = window.localStorage.getItem(WISHLIST_KEY);
      if (rawCart) {
        const parsed = JSON.parse(rawCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
      if (rawWish) {
        const parsed = JSON.parse(rawWish);
        if (Array.isArray(parsed)) setWishlist(parsed);
      }
    } catch {
      // Ignore corrupt storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore quota errors
    }
  }, [wishlist, hydrated]);

  const notify = useCallback((message: string) => {
    setAnnouncement("");
    setToast(message);
    window.setTimeout(() => setAnnouncement(message), 20);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  }, []);

  const addToCart = useCallback(
    (product: Product, size: string, quantity = 1) => {
      if (!product.inStock) return;
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.size === size
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = {
            ...next[idx],
            quantity: Math.min(10, next[idx].quantity + quantity),
          };
          return next;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0],
            price: product.price,
            oldPrice: product.oldPrice,
            size,
            colour: product.colour,
            dispatchType: product.dispatchType,
            quantity: Math.min(10, Math.max(1, quantity)),
          },
        ];
      });
      notify(`Added ${product.name} (${size}) to your bag`);
      setToast(null);
      setIsCartOpen(true);
    },
    [notify]
  );

  const updateQuantity = useCallback((productId: string, size: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => !(item.productId === productId && item.size === size));
      }
      return prev.map((item) =>
        item.productId === productId && item.size === size
          ? { ...item, quantity: Math.min(10, quantity) }
          : item
      );
    });
  }, []);

  const removeFromCart = useCallback(
    (productId: string, size: string) => {
      setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
      notify("Item removed from your bag");
    },
    [notify]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const label = productName || "item";
        notify(exists ? `Removed ${label} from wishlist` : `Saved ${label} to wishlist`);
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [notify]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      cart,
      wishlist,
      cartCount,
      subtotal,
      isCartOpen,
      isSearchOpen,
      announcement,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
    }),
    [
      hydrated,
      cart,
      wishlist,
      cartCount,
      subtotal,
      isCartOpen,
      isSearchOpen,
      announcement,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isWishlisted,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {/* Polite live region for cart/wishlist feedback */}
      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
      {toast ? (
        <div
          aria-hidden="true"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-maroon text-ivory px-5 py-3 text-sm tracking-wide border border-gold/60 rounded-[2px] shadow-[0_12px_32px_rgba(43,37,35,0.22)] max-w-[90dvw] text-center"
        >
          {toast}
        </div>
      ) : null}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
