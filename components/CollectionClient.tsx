"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { Product } from "@/data/products";
import { SITE } from "@/data/site";
import { ProductCard } from "./ProductCard";

interface CollectionClientProps {
  products: Product[];
  initialSize?: string;
}

type SortOption = "featured" | "newest" | "price-asc" | "price-desc";
type PriceRange = "all" | "under-1000" | "1000-2000" | "above-2000";

export function CollectionClient({ products, initialSize = "" }: CollectionClientProps) {
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyImmediate, setOnlyImmediate] = useState(false);
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [selectedSizes, setSelectedSizes] = useState<string[]>(
    initialSize ? [initialSize] : []
  );
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const filterDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = filterDialogRef.current;
    if (!dialog) return;
    if (mobileFiltersOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [mobileFiltersOpen]);

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    const ordered = [...SITE.sizes, ...SITE.kidsSizes];
    return ordered.filter((s) => set.has(s));
  }, [products]);

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const resetFilters = () => {
    setOnlyInStock(false);
    setOnlyImmediate(false);
    setPriceRange("all");
    setSelectedSizes([]);
    setSortBy("featured");
  };

  const activeFilterCount =
    (onlyInStock ? 1 : 0) +
    (onlyImmediate ? 1 : 0) +
    (priceRange !== "all" ? 1 : 0) +
    selectedSizes.length;

  const filtered = useMemo(() => {
    let list = [...products];
    if (onlyInStock) list = list.filter((p) => p.inStock);
    if (onlyImmediate) list = list.filter((p) => p.dispatchType === "Immediate Dispatch");
    if (priceRange === "under-1000") list = list.filter((p) => p.price < 1000);
    if (priceRange === "1000-2000")
      list = list.filter((p) => p.price >= 1000 && p.price <= 2000);
    if (priceRange === "above-2000") list = list.filter((p) => p.price > 2000);
    if (selectedSizes.length > 0) {
      list = list.filter((p) => selectedSizes.some((s) => p.sizes.includes(s)));
    }

    switch (sortBy) {
      case "newest":
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew) || a.featuredRank - b.featuredRank);
        break;
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      default:
        list.sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return list;
  }, [products, onlyInStock, onlyImmediate, priceRange, selectedSizes, sortBy]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = filterDialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      setMobileFiltersOpen(false);
    }
  };

  const renderFilterControls = (idPrefix: string) => (
    <div className="space-y-6">
      {/* Availability */}
      <fieldset>
        <legend className="text-xs uppercase tracking-[0.12em] text-maroon font-medium mb-3">
          Availability
        </legend>
        <div className="space-y-2.5">
          <label
            htmlFor={`${idPrefix}-instock`}
            className="flex items-center gap-3 min-h-9 text-sm text-charcoal cursor-pointer"
          >
            <input
              id={`${idPrefix}-instock`}
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="w-4 h-4 accent-maroon"
            />
            <span>In stock only</span>
          </label>
          <label
            htmlFor={`${idPrefix}-immediate`}
            className="flex items-center gap-3 min-h-9 text-sm text-charcoal cursor-pointer"
          >
            <input
              id={`${idPrefix}-immediate`}
              type="checkbox"
              checked={onlyImmediate}
              onChange={(e) => setOnlyImmediate(e.target.checked)}
              className="w-4 h-4 accent-maroon"
            />
            <span>Immediate Dispatch</span>
          </label>
        </div>
      </fieldset>

      <div className="border-t border-line" />

      {/* Price */}
      <fieldset>
        <legend className="text-xs uppercase tracking-[0.12em] text-maroon font-medium mb-3">
          Price Range
        </legend>
        <div className="space-y-2">
          {[
            { value: "all", label: "All prices" },
            { value: "under-1000", label: "Under ₹1,000" },
            { value: "1000-2000", label: "₹1,000 – ₹2,000" },
            { value: "above-2000", label: "Above ₹2,000" },
          ].map((opt) => (
            <label
              key={opt.value}
              htmlFor={`${idPrefix}-price-${opt.value}`}
              className="flex items-center gap-3 min-h-9 text-sm text-charcoal cursor-pointer"
            >
              <input
                id={`${idPrefix}-price-${opt.value}`}
                type="radio"
                name={`${idPrefix}-price`}
                value={opt.value}
                checked={priceRange === opt.value}
                onChange={() => setPriceRange(opt.value as PriceRange)}
                className="w-4 h-4 accent-maroon"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="border-t border-line" />

      {/* Size */}
      <fieldset>
        <legend className="text-xs uppercase tracking-[0.12em] text-maroon font-medium mb-3">
          Size
        </legend>
        <div className="flex flex-wrap gap-2">
          {availableSizes.map((size) => {
            const active = selectedSizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => toggleSize(size)}
                className={`min-w-11 min-h-11 px-2.5 text-xs font-medium rounded-[2px] border transition-colors ${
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
      </fieldset>

      {activeFilterCount > 0 ? (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full min-h-11 border border-gold-border text-xs uppercase tracking-[0.1em] text-charcoal hover:border-maroon hover:text-maroon rounded-[2px] transition-colors"
        >
          Clear All Filters ({activeFilterCount})
        </button>
      ) : null}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Desktop sidebar filters */}
      <aside aria-label="Product filters" className="hidden lg:block lg:col-span-3">
        <div className="sticky top-24 bg-cream/55 boutique-card-border rounded-[4px] p-5">
          <div className="flex items-center justify-between pb-3 mb-5 border-b border-gold/30">
            <h2 className="font-serif text-xl text-maroon">Filter By</h2>
            {activeFilterCount > 0 ? (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs text-muted hover:text-maroon underline underline-offset-2"
              >
                Reset
              </button>
            ) : null}
          </div>
          {renderFilterControls("desktop")}
        </div>
      </aside>

      {/* Main grid area */}
      <div className="lg:col-span-9">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-line">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              aria-expanded={mobileFiltersOpen}
              aria-controls="mobile-filters-drawer"
              className="lg:hidden inline-flex items-center gap-2 min-h-11 px-4 border border-gold-border bg-cream/70 text-charcoal text-xs uppercase tracking-[0.08em] font-medium rounded-[2px]"
            >
              <SlidersHorizontal className="w-4 h-4 text-maroon" aria-hidden="true" />
              Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}
            </button>

            <p className="text-sm text-muted" role="status" aria-live="polite">
              Showing <span className="text-charcoal font-medium">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "piece" : "pieces"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="collection-sort" className="text-xs uppercase tracking-[0.08em] text-muted">
              Sort
            </label>
            <select
              id="collection-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-11 px-3 pr-8 bg-[#fffdfa] border border-gold-border rounded-[2px] text-sm text-charcoal focus-visible:border-maroon"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Active size pills summary */}
        {selectedSizes.length > 0 ? (
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="text-xs text-muted">Active sizes:</span>
            {selectedSizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className="inline-flex items-center gap-1.5 min-h-8 px-2.5 bg-cream border border-gold-border text-xs text-charcoal rounded-[2px] hover:border-maroon"
              >
                {size}
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            ))}
          </div>
        ) : null}

        {/* Product grid: 4 cols desktop, 2 cols mobile */}
        {filtered.length === 0 ? (
          <div className="py-16 px-4 text-center bg-cream/45 border border-line rounded-[4px]">
            <p className="font-serif text-2xl text-maroon mb-2">
              No pieces match those filters
            </p>
            <p className="text-sm text-muted mb-6">
              Try clearing a price range or size filter to view more styles from this collection.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center justify-center min-h-11 px-6 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] rounded-[2px] hover:bg-maroon-dark"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filtered.map((product, idx) => (
              <ProductCard key={product.id} product={product} priority={idx < 4} />
            ))}
          </div>
        )}
      </div>

      {/* Mobile Filter Drawer */}
      <dialog
        ref={filterDialogRef}
        id="mobile-filters-drawer"
        aria-labelledby="mobile-filters-title"
        className="drawer-left"
        onClose={() => setMobileFiltersOpen(false)}
        onClick={handleBackdropClick}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-line bg-cream/60">
          <h1 id="mobile-filters-title" className="font-serif text-2xl text-maroon">
            Filters
          </h1>
          <button
            type="button"
            autoFocus
            onClick={() => setMobileFiltersOpen(false)}
            aria-label="Close filters"
            className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:text-maroon"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">{renderFilterControls("mobile")}</div>
        <div className="p-4 border-t border-line bg-cream/60">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(false)}
            className="w-full min-h-12 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium rounded-[2px]"
          >
            Show {filtered.length} {filtered.length === 1 ? "Piece" : "Pieces"}
          </button>
        </div>
      </dialog>
    </div>
  );
}
