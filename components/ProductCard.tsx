"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "@/data/products";
import { formatINR, getDiscountPercent } from "@/lib/format";
import { useStore } from "@/lib/store";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, hydrated } = useStore();
  const wished = hydrated && isWishlisted(product.id);
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const secondImage = product.images[1] || product.images[0];
  const hasDistinctSecond = secondImage !== product.images[0];

  return (
    <article className="group flex flex-col h-full bg-[#fffdfa] boutique-card-border rounded-[4px] overflow-hidden shadow-[0_4px_18px_rgba(43,37,35,0.04)] hover:shadow-[0_12px_32px_rgba(43,37,35,0.09)] transition-shadow duration-300">
      {/* Image container (exact 3:4 aspect ratio) */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-cream">
        <Link
          href={`/products/${product.slug}`}
          className="block w-full h-full relative"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0]}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            loading={priority ? "eager" : "lazy"}
            className={`object-cover object-top transition-all duration-700 ease-out ${
              hasDistinctSecond
                ? "group-hover:opacity-0 group-hover:scale-[1.04]"
                : "group-hover:scale-[1.05]"
            } ${!product.inStock ? "grayscale-[30%] opacity-80" : ""}`}
          />
          {hasDistinctSecond ? (
            <Image
              src={secondImage}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              loading="lazy"
              className={`object-cover object-top opacity-0 scale-[1.03] group-hover:opacity-100 group-hover:scale-100 transition-all duration-700 ease-out ${
                !product.inStock ? "grayscale-[30%]" : ""
              }`}
            />
          ) : null}
        </Link>

        {/* Top-left badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-1.5 pointer-events-none">
          {!product.inStock ? (
            <span className="bg-charcoal text-ivory text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-[2px] font-medium">
              Sold Out
            </span>
          ) : discount > 0 ? (
            <span className="bg-maroon text-ivory text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-[2px] font-medium">
              Sale
            </span>
          ) : null}
        </div>

        {/* Top-right wishlist heart (44px touch target) */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-pressed={wished}
          aria-label={
            wished
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute top-1.5 right-1.5 inline-flex items-center justify-center min-w-11 min-h-11 rounded-full bg-ivory/90 text-charcoal hover:text-maroon hover:bg-ivory shadow-sm transition-colors"
        >
          <Heart
            className={`w-[18px] h-[18px] transition-colors ${
              wished ? "fill-maroon text-maroon" : "text-charcoal"
            }`}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </button>

        {/* Bottom-left dispatch pill */}
        <span
          className={`absolute bottom-2.5 left-2.5 pointer-events-none text-[11px] tracking-[0.04em] px-2.5 py-1 rounded-[2px] font-medium ${
            product.dispatchType === "Immediate Dispatch"
              ? "bg-ivory/95 text-success border border-success/25"
              : "bg-ivory/95 text-maroon border border-gold/50"
          }`}
        >
          {product.dispatchType}
        </span>
      </div>

      {/* Card details */}
      <div className="flex flex-col flex-1 p-3.5 sm:p-4">
        <p className="text-[11px] uppercase tracking-[0.09em] text-muted mb-1">
          {product.categoryLabel}
        </p>

        <h3 className="font-serif text-[15px] sm:text-[17px] xl:text-[18px] font-medium text-charcoal leading-[1.28] line-clamp-2 min-h-[2.6em]">
          <Link
            href={`/products/${product.slug}`}
            className="hover:text-maroon transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        {/* Price row */}
        <div className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-[15px] sm:text-base font-medium text-maroon">
            {formatINR(product.price)}
          </span>
          {discount > 0 ? (
            <>
              <span className="text-xs sm:text-[13px] text-muted line-through">
                {formatINR(product.oldPrice)}
              </span>
              <span className="text-[11px] sm:text-xs font-medium text-success">
                {discount}% off
              </span>
            </>
          ) : null}
        </div>

        {/* Action button pushed to bottom so every card aligns */}
        <div className="mt-auto pt-4">
          <Link
            href={`/products/${product.slug}`}
            className={`w-full inline-flex items-center justify-center min-h-11 px-3 text-xs uppercase tracking-[0.1em] font-medium rounded-[2px] transition-colors ${
              product.inStock
                ? "border border-maroon text-maroon hover:bg-maroon hover:text-ivory"
                : "border border-charcoal/30 bg-parchment/60 text-muted hover:text-charcoal"
            }`}
          >
            {product.inStock ? "Choose Options" : "Sold Out — View Details"}
          </Link>
        </div>
      </div>
    </article>
  );
}
