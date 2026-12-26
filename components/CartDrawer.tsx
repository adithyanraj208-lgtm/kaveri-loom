"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/format";

const FREE_SHIPPING_THRESHOLD = 1999;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
  } = useStore();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isCartOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isCartOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) closeCart();
  };

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <dialog
      ref={dialogRef}
      id="cart-drawer"
      aria-labelledby="cart-drawer-title"
      className="drawer-right"
      onClose={closeCart}
      onClick={handleBackdropClick}
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-line bg-cream/60">
        <div>
          <h1 id="cart-drawer-title" className="font-serif text-2xl text-maroon leading-none">
            Your Bag
          </h1>
          <p className="text-xs text-muted mt-1">
            {cartCount} {cartCount === 1 ? "item" : "items"}
          </p>
        </div>
        <button
          type="button"
          autoFocus
          onClick={closeCart}
          aria-label="Close shopping bag"
          className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:text-maroon transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Free shipping bar */}
      {cart.length > 0 ? (
        <div className="px-5 py-3 bg-cream/40 border-b border-line">
          <p className="text-xs text-charcoal mb-2">
            {remainingForFreeShipping === 0
              ? "You have unlocked complimentary shipping across India."
              : `Add ${formatINR(remainingForFreeShipping)} more for complimentary shipping.`}
          </p>
          <div className="h-1.5 w-full bg-parchment rounded-full overflow-hidden">
            <div
              className="h-full bg-maroon transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      ) : null}

      {/* Cart items */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {cart.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
            <ShoppingBag className="w-10 h-10 text-gold mb-4" strokeWidth={1.3} aria-hidden="true" />
            <p className="font-serif text-xl text-charcoal mb-2">Your bag is currently empty</p>
            <p className="text-sm text-muted mb-6 max-w-xs">
              Explore our signature handpicked ensembles tailored in breathable South Indian weaves.
            </p>
            <Link
              href="/collections/all"
              onClick={closeCart}
              className="inline-flex items-center justify-center min-h-11 px-6 bg-maroon text-ivory text-xs uppercase tracking-[0.1em] hover:bg-maroon-dark transition-colors rounded-[2px]"
            >
              Browse Collections
            </Link>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {cart.map((item) => (
              <li key={`${item.productId}-${item.size}`} className="py-4 flex gap-3.5">
                <Link
                  href={`/products/${item.slug}`}
                  onClick={closeCart}
                  className="relative w-20 aspect-[3/4] shrink-0 overflow-hidden rounded-[2px] bg-cream border border-line"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="text-sm font-medium text-charcoal hover:text-maroon leading-snug line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.size)}
                      aria-label={`Remove ${item.name} size ${item.size}`}
                      className="inline-flex items-center justify-center min-w-9 min-h-9 -mr-2 -mt-2 text-muted hover:text-danger transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-xs text-muted mt-0.5">
                    Size: {item.size} &middot; {item.colour}
                  </p>
                  <p className="text-[11px] text-maroon/90 mt-0.5">{item.dispatchType}</p>

                  <div className="mt-auto pt-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center border border-gold-border rounded-[2px]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="inline-flex items-center justify-center min-w-9 min-h-9 text-charcoal hover:bg-cream"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span
                        className="min-w-7 text-center text-xs font-medium"
                        aria-live="polite"
                      >
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="inline-flex items-center justify-center min-w-9 min-h-9 text-charcoal hover:bg-cream"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-sm font-medium text-maroon">
                        {formatINR(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Footer summary */}
      {cart.length > 0 ? (
        <div className="p-5 border-t border-gold/40 bg-cream/60 space-y-3">
          <div className="flex items-center justify-between text-base">
            <span className="text-charcoal font-medium">Subtotal</span>
            <span className="font-serif text-2xl font-medium text-maroon">
              {formatINR(subtotal)}
            </span>
          </div>
          <p className="text-xs text-muted">
            Shipping confirmed on WhatsApp. No online payment required now.
          </p>
          <div className="grid grid-cols-1 gap-2.5 pt-1">
            <Link
              href="/checkout"
              onClick={closeCart}
              className="inline-flex items-center justify-center min-h-12 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark transition-colors rounded-[2px]"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="inline-flex items-center justify-center min-h-11 border border-maroon text-maroon text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon/5 transition-colors rounded-[2px]"
            >
              View Full Bag
            </Link>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
