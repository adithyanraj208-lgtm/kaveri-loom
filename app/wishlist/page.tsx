"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="mb-10 pb-5 border-b border-gold/30 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-2">
            Saved Locally
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-maroon">
            Your Wishlist
          </h1>
        </div>
        {hydrated && savedProducts.length > 0 ? (
          <p className="text-sm text-muted">
            {savedProducts.length} {savedProducts.length === 1 ? "piece" : "pieces"}
          </p>
        ) : null}
      </header>

      {!hydrated ? (
        <div className="py-16 text-center text-sm text-muted">Loading wishlist...</div>
      ) : savedProducts.length === 0 ? (
        <div className="py-20 px-4 text-center bg-cream/45 border border-line rounded-[4px]">
          <Heart className="w-12 h-12 text-gold mx-auto mb-4" strokeWidth={1.3} aria-hidden="true" />
          <h2 className="font-serif text-3xl text-charcoal mb-2">Nothing saved yet</h2>
          <p className="text-sm text-muted max-w-sm mx-auto mb-7">
            Tap the heart icon on any style you love to keep it handy while you decide.
          </p>
          <Link
            href="/collections/all"
            className="inline-flex items-center justify-center min-h-12 px-8 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark rounded-[2px]"
          >
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
