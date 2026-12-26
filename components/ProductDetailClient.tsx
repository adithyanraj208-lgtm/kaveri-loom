"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Check,
  ChevronDown,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Truck,
  ZoomIn,
} from "lucide-react";
import type { Product } from "@/data/products";
import {
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
  formatINR,
  getDiscountPercent,
} from "@/lib/format";
import { useStore } from "@/lib/store";
import { SizeChartModal } from "./SizeChartModal";
import { ProductCard } from "./ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { addToCart, isWishlisted, toggleWishlist, hydrated } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number } | null>(null);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "M");
  const [quantity, setQuantity] = useState(1);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [sizeError, setSizeError] = useState("");
  const [openAccordion, setOpenAccordion] = useState<"fabric" | "delivery" | null>("fabric");

  const discount = getDiscountPercent(product.price, product.oldPrice);
  const wished = hydrated && isWishlisted(product.id);
  const currentImg = product.images[selectedImage] || product.images[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const handleAddToCart = () => {
    if (!product.inStock) return;
    if (!selectedSize) {
      setSizeError("Please select a size before adding to bag.");
      return;
    }
    setSizeError("");
    addToCart(product, selectedSize, quantity);
  };

  const whatsappUrl = buildWhatsAppUrl(
    buildProductWhatsAppMessage({
      name: product.name,
      size: selectedSize,
      quantity,
      price: product.price,
      slug: product.slug,
    })
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.08em] text-muted mb-6">
        <ol className="flex items-center gap-2 flex-wrap">
          <li>
            <Link href="/" className="hover:text-maroon">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/collections/${product.category}`} className="hover:text-maroon">
              {product.categoryLabel}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-maroon font-medium truncate max-w-[200px] sm:max-w-none">
            {product.name}
          </li>
        </ol>
      </nav>

      {/* Main layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left: Image Gallery with Hover Zoom */}
        <div className="lg:col-span-6 space-y-3.5">
          <div
            className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-cream boutique-card-border cursor-zoom-in"
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setZoomOrigin(null)}
          >
            <Image
              src={currentImg}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-200 ease-out"
              style={
                zoomOrigin
                  ? {
                      transform: "scale(1.85)",
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    }
                  : undefined
              }
            />
            {!product.inStock ? (
              <span className="absolute top-3 left-3 bg-charcoal text-ivory text-xs uppercase tracking-[0.1em] px-3 py-1.5 rounded-[2px]">
                Sold Out
              </span>
            ) : discount > 0 ? (
              <span className="absolute top-3 left-3 bg-maroon text-ivory text-xs uppercase tracking-[0.1em] px-3 py-1.5 rounded-[2px]">
                Sale &middot; {discount}% Off
              </span>
            ) : null}
            <span className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-3 right-3 bg-ivory/90 text-charcoal text-[11px] px-2.5 py-1 rounded-[2px] pointer-events-none">
              <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
              Hover to zoom
            </span>
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 ? (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  aria-label={`View image ${idx + 1} of ${product.name}`}
                  aria-pressed={selectedImage === idx}
                  className={`relative w-20 aspect-[3/4] overflow-hidden rounded-[2px] border-2 transition-colors ${
                    selectedImage === idx
                      ? "border-maroon"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} preview ${idx + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Product Info */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="text-xs uppercase tracking-[0.14em] text-gold font-medium">
              {product.categoryLabel}
            </span>
            <span
              className={`text-[11px] uppercase tracking-[0.08em] px-2.5 py-1 rounded-[2px] font-medium ${
                product.dispatchType === "Immediate Dispatch"
                  ? "bg-success/10 text-success border border-success/25"
                  : "bg-maroon/10 text-maroon border border-gold/50"
              }`}
            >
              {product.dispatchType}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-charcoal leading-tight">
            {product.name}
          </h1>

          {/* Price block */}
          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-2xl sm:text-3xl font-medium text-maroon">
              {formatINR(product.price)}
            </span>
            {discount > 0 ? (
              <>
                <span className="text-base text-muted line-through">
                  {formatINR(product.oldPrice)}
                </span>
                <span className="text-xs uppercase tracking-[0.08em] font-medium text-success bg-success/10 px-2 py-0.5 rounded-[2px]">
                  Save {discount}%
                </span>
              </>
            ) : null}
          </div>
          <p className="text-xs text-muted mt-1">Inclusive of all taxes. Shipping calculated at checkout.</p>

          <p className="mt-5 text-[15px] text-charcoal/90 leading-relaxed">
            {product.description}
          </p>

          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm bg-cream/60 border border-line rounded-[3px] p-4">
            <div>
              <dt className="text-xs uppercase tracking-[0.08em] text-muted">Colour</dt>
              <dd className="font-medium text-charcoal mt-0.5">{product.colour}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.08em] text-muted">Fabric</dt>
              <dd className="font-medium text-charcoal mt-0.5">{product.fabric}</dd>
            </div>
          </dl>

          {/* Size selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs uppercase tracking-[0.12em] font-medium text-charcoal">
                Select Size: <span className="text-maroon">{selectedSize}</span>
              </span>
              <button
                type="button"
                onClick={() => setSizeChartOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.08em] text-maroon underline underline-offset-4 hover:text-maroon-dark min-h-9"
              >
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                Size Chart
              </button>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Choose garment size">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setSelectedSize(size);
                      setSizeError("");
                    }}
                    className={`min-w-12 min-h-11 px-3 text-xs uppercase tracking-[0.06em] font-medium rounded-[2px] border transition-colors ${
                      active
                        ? "bg-maroon text-ivory border-maroon"
                        : "bg-ivory text-charcoal border-gold-border hover:border-maroon"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            {sizeError ? <p className="text-xs text-danger mt-2">{sizeError}</p> : null}
          </div>

          {/* Quantity + Wishlist */}
          <div className="mt-6 flex items-center gap-4">
            <div>
              <span className="block text-xs uppercase tracking-[0.12em] font-medium text-charcoal mb-2">
                Quantity
              </span>
              <div className="inline-flex items-center border border-gold-border bg-ivory rounded-[2px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:bg-cream"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="min-w-10 text-center text-sm font-medium" aria-live="polite">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:bg-cream"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-pressed={wished}
                className={`inline-flex items-center gap-2 min-h-11 px-4 border rounded-[2px] text-xs uppercase tracking-[0.08em] font-medium transition-colors ${
                  wished
                    ? "border-maroon bg-maroon/5 text-maroon"
                    : "border-gold-border text-charcoal hover:border-maroon"
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${wished ? "fill-maroon text-maroon" : ""}`}
                  aria-hidden="true"
                />
                {wished ? "Saved" : "Wishlist"}
              </button>
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className={`inline-flex items-center justify-center gap-2 min-h-12 px-6 text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors ${
                product.inStock
                  ? "bg-maroon text-ivory hover:bg-maroon-dark"
                  : "bg-parchment text-muted cursor-not-allowed"
              }`}
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              {product.inStock ? "Add to Cart" : "Sold Out"}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-12 px-6 border border-[#25634a] text-[#1d503c] bg-[#f4faf7] hover:bg-[#e5f4ec] text-xs uppercase tracking-[0.12em] font-medium rounded-[2px] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Order on WhatsApp
            </a>
          </div>

          {product.isBogo ? (
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-maroon bg-cream px-3 py-2 rounded-[2px] border border-gold/40">
              <Check className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
              Eligible for our seasonal Buy 1 Get 1 edit. Mention your second style on WhatsApp.
            </p>
          ) : null}

          {/* Accordions: Fabric & Care, Delivery Details */}
          <div className="mt-8 border-t border-line divide-y divide-line">
            <div>
              <h2 className="text-base font-medium">
                <button
                  type="button"
                  aria-expanded={openAccordion === "fabric"}
                  aria-controls="panel-fabric"
                  onClick={() =>
                    setOpenAccordion((cur) => (cur === "fabric" ? null : "fabric"))
                  }
                  className="w-full flex items-center justify-between py-4 text-left font-serif text-xl text-charcoal hover:text-maroon"
                >
                  <span>Fabric &amp; Care</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gold transition-transform ${
                      openAccordion === "fabric" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h2>
              {openAccordion === "fabric" ? (
                <div id="panel-fabric" className="pb-4 text-sm text-muted leading-relaxed space-y-2">
                  <p>
                    <strong className="text-charcoal font-medium">Material:</strong> {product.fabric}
                  </p>
                  <p>
                    <strong className="text-charcoal font-medium">Care instructions:</strong> {product.care}
                  </p>
                </div>
              ) : null}
            </div>

            <div>
              <h2 className="text-base font-medium">
                <button
                  type="button"
                  aria-expanded={openAccordion === "delivery"}
                  aria-controls="panel-delivery"
                  onClick={() =>
                    setOpenAccordion((cur) => (cur === "delivery" ? null : "delivery"))
                  }
                  className="w-full flex items-center justify-between py-4 text-left font-serif text-xl text-charcoal hover:text-maroon"
                >
                  <span>Delivery Details</span>
                  <ChevronDown
                    className={`w-4 h-4 text-gold transition-transform ${
                      openAccordion === "delivery" ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </h2>
              {openAccordion === "delivery" ? (
                <div id="panel-delivery" className="pb-4 text-sm text-muted leading-relaxed space-y-2">
                  <p className="flex items-start gap-2">
                    <Truck className="w-4 h-4 text-maroon shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      {product.dispatchType === "Immediate Dispatch"
                        ? "Ready in stock. Same-day dispatch on orders placed before 3:00 PM IST. Delivery in 2–5 business days."
                        : "Made to Order in our Chennai studio. Dispatches in 5–7 business days with WhatsApp tracking updates."}
                    </span>
                  </p>
                  <p>
                    Free shipping across India on orders of ₹1,999 and above. See our{" "}
                    <Link href="/policies/shipping" className="text-maroon underline underline-offset-2">
                      Shipping Policy
                    </Link>{" "}
                    and{" "}
                    <Link href="/policies/returns" className="text-maroon underline underline-offset-2">
                      Returns Policy
                    </Link>
                    .
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 sm:mt-24 pt-12 border-t border-gold/30">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-1">
              Complete the Wardrobe
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-maroon">
              You May Also Love
            </h2>
          </div>
          <Link
            href={`/collections/${product.category}`}
            className="text-xs uppercase tracking-[0.1em] text-maroon underline underline-offset-4 hover:text-maroon-dark shrink-0"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <SizeChartModal
        open={sizeChartOpen}
        onClose={() => setSizeChartOpen(false)}
        isKids={product.category === "kids"}
      />
    </div>
  );
}
