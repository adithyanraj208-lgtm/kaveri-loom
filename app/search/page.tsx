"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

function SearchResultsInner() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") || "";
  const [input, setInput] = useState(initialQuery);

  const query = initialQuery.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!query) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.categoryLabel.toLowerCase().includes(query) ||
        p.colour.toLowerCase().includes(query) ||
        p.fabric.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    router.replace(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <header className="max-w-2xl mb-10">
        <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-2">
          Find Your Style
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-maroon leading-tight">
          Search
        </h1>

        <form onSubmit={handleSubmit} role="search" className="mt-6 flex gap-2.5">
          <div className="relative flex-1">
            <label htmlFor="page-search-input" className="visually-hidden">
              Search products by name, category, colour, or fabric
            </label>
            <Search
              className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="page-search-input"
              type="search"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search half saree, emerald, mulmul, kids..."
              className="field-input pl-10"
            />
          </div>
          <button
            type="submit"
            className="min-h-11 px-6 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark rounded-[2px] shrink-0"
          >
            Search
          </button>
        </form>

        <p className="text-sm text-muted mt-4" role="status" aria-live="polite">
          {query
            ? `Showing ${matches.length} ${matches.length === 1 ? "result" : "results"} for "${initialQuery}"`
            : `Showing all ${matches.length} styles`}
        </p>
      </header>

      {matches.length === 0 ? (
        <div className="py-16 px-4 text-center bg-cream/45 border border-line rounded-[4px]">
          <p className="font-serif text-2xl text-maroon mb-2">
            No matching pieces found
          </p>
          <p className="text-sm text-muted mb-6">
            Try another keyword like &ldquo;silk&rdquo;, &ldquo;maroon&rdquo;, &ldquo;anarkali&rdquo;, &ldquo;lounge&rdquo;, or &ldquo;maternity&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setInput("");
              router.replace("/search");
            }}
            className="min-h-11 px-6 border border-maroon text-maroon text-xs uppercase tracking-[0.12em] rounded-[2px] hover:bg-maroon hover:text-ivory transition-colors"
          >
            View All Styles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {matches.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-muted">
          Loading search...
        </div>
      }
    >
      <SearchResultsInner />
    </Suspense>
  );
}
