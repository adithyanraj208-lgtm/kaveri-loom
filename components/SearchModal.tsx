"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatINR } from "@/lib/format";
import { useStore } from "@/lib/store";

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isSearchOpen) {
      if (!dialog.open) {
        dialog.showModal();
        window.setTimeout(() => inputRef.current?.focus(), 40);
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colour.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    closeSearch();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) closeSearch();
  };

  return (
    <dialog
      ref={dialogRef}
      id="search-modal"
      aria-labelledby="search-modal-title"
      className="modal-center"
      onClose={closeSearch}
      onClick={handleBackdropClick}
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-line bg-cream/60">
        <h1 id="search-modal-title" className="font-serif text-2xl text-maroon">
          Search Our Boutique
        </h1>
        <button
          type="button"
          onClick={closeSearch}
          aria-label="Close search"
          className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:text-maroon"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <div className="p-5 overflow-y-auto">
        <form onSubmit={handleSubmit} role="search" className="flex gap-2">
          <div className="relative flex-1">
            <label htmlFor="quick-search-input" className="visually-hidden">
              Search sarees, kurtis, anarkalis, colours, or fabrics
            </label>
            <Search
              className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              id="quick-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Anarkali, silk, maroon, maternity..."
              className="field-input pl-10"
            />
          </div>
          <button
            type="submit"
            className="min-h-11 px-5 bg-maroon text-ivory text-xs uppercase tracking-[0.1em] hover:bg-maroon-dark rounded-[2px] shrink-0"
          >
            Search
          </button>
        </form>

        <div className="mt-5">
          <p className="text-xs uppercase tracking-[0.08em] text-muted mb-3">
            {query.trim() ? `Matches for "${query.trim()}"` : "Popular Styles"}
          </p>
          {results.length === 0 ? (
            <p className="text-sm text-muted py-6 text-center">
              No styles found matching &ldquo;{query.trim()}&rdquo;. Try searching for silk, cotton, anarkali, or kids.
            </p>
          ) : (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={closeSearch}
                    className="flex items-center gap-3 p-2 rounded-[3px] border border-line hover:border-gold bg-cream/30 hover:bg-cream transition-colors"
                  >
                    <div className="relative w-14 aspect-[3/4] shrink-0 overflow-hidden rounded-[2px] bg-cream">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-charcoal truncate">{product.name}</p>
                      <p className="text-xs text-muted truncate">{product.colour} &middot; {product.fabric}</p>
                      <p className="text-sm font-medium text-maroon mt-0.5">{formatINR(product.price)}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 text-right">
            <Link
              href={query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search"}
              onClick={closeSearch}
              className="text-xs uppercase tracking-[0.08em] text-maroon underline underline-offset-4 hover:text-maroon-dark"
            >
              View all search results
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}
