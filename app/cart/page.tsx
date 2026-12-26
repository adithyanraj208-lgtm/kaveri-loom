"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { formatINR } from "@/lib/format";

const FREE_SHIPPING_THRESHOLD = 1999;

export default function CartPage() {
  const { cart, cartCount, subtotal, hydrated, updateQuantity, removeFromCart } = useStore();
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
  const grandTotal = subtotal + shippingFee;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="mb-8 pb-5 border-b border-gold/30 flex items-baseline justify-between gap-4">
        <h1 className="font-serif text-4xl sm:text-5xl text-maroon">Shopping Bag</h1>
        {hydrated && cartCount > 0 ? (
          <p className="text-sm text-muted">
            {cartCount} {cartCount === 1 ? "item" : "items"}
          </p>
        ) : null}
      </header>

      {!hydrated ? (
        <div className="py-16 text-center text-muted text-sm">Loading your bag...</div>
      ) : cart.length === 0 ? (
        <div className="py-20 px-4 text-center bg-cream/45 border border-line rounded-[4px]">
          <ShoppingBag className="w-12 h-12 text-gold mx-auto mb-4" strokeWidth={1.3} aria-hidden="true" />
          <h2 className="font-serif text-3xl text-charcoal mb-2">Your bag is empty</h2>
          <p className="text-sm text-muted max-w-sm mx-auto mb-7">
            Discover small-batch silk half sarees, anarkalis, 3-piece kurti sets, and everyday cotton dresses.
          </p>
          <Link
            href="/collections/all"
            className="inline-flex items-center justify-center min-h-12 px-8 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark rounded-[2px]"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <ul className="divide-y divide-line border-y border-line">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.size}`}
                  className="py-6 flex gap-4 sm:gap-6 items-start"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative w-24 sm:w-28 aspect-[3/4] shrink-0 overflow-hidden rounded-[2px] bg-cream border border-line"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="112px"
                      className="object-cover object-top"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-serif text-xl sm:text-2xl text-charcoal leading-snug">
                          <Link href={`/products/${item.slug}`} className="hover:text-maroon">
                            {item.name}
                          </Link>
                        </h2>
                        <p className="text-sm text-muted mt-1">
                          Size: {item.size} &middot; {item.colour}
                        </p>
                        <p className="text-xs text-maroon/90 mt-1">{item.dispatchType}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.size)}
                        aria-label={`Remove ${item.name} size ${item.size}`}
                        className="inline-flex items-center justify-center min-w-11 min-h-11 -mt-2 -mr-2 text-muted hover:text-danger transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex items-center border border-gold-border bg-ivory rounded-[2px]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:bg-cream"
                        >
                          <Minus className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <span className="min-w-9 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.productId, item.size, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:bg-cream"
                        >
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-base sm:text-lg font-medium text-maroon">
                          {formatINR(item.price * item.quantity)}
                        </p>
                        <p className="text-xs text-muted">
                          {formatINR(item.price)} each
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 bg-cream/70 boutique-card-border rounded-[4px] p-6 space-y-5">
              <h2 className="font-serif text-2xl text-maroon border-b border-gold/30 pb-3">
                Order Summary
              </h2>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="text-charcoal font-medium">{formatINR(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Shipping (India)</dt>
                  <dd className="text-charcoal font-medium">
                    {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
                  </dd>
                </div>
                <div className="pt-3 border-t border-gold/30 flex justify-between items-baseline">
                  <dt className="font-medium text-charcoal text-base">Estimated Total</dt>
                  <dd className="font-serif text-2xl font-medium text-maroon">
                    {formatINR(grandTotal)}
                  </dd>
                </div>
              </dl>

              {shippingFee > 0 ? (
                <p className="text-xs text-muted">
                  Add {formatINR(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary shipping.
                </p>
              ) : (
                <p className="text-xs text-success">
                  Complimentary shipping unlocked on this order.
                </p>
              )}

              <Link
                href="/checkout"
                className="w-full inline-flex items-center justify-center min-h-12 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark transition-colors rounded-[2px]"
              >
                Proceed to WhatsApp Checkout
              </Link>

              <Link
                href="/collections/all"
                className="w-full inline-flex items-center justify-center min-h-11 border border-gold-border text-charcoal text-xs uppercase tracking-[0.1em] hover:border-maroon hover:text-maroon rounded-[2px]"
              >
                Continue Shopping
              </Link>

              <p className="text-xs text-muted leading-relaxed">
                No online payment is taken on this site. Your order summary will open neatly formatted in WhatsApp.
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
