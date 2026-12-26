"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

interface NewLaunchesCarouselProps {
  products: Product[];
}

export function NewLaunchesCarousel({ products }: NewLaunchesCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const lastSettledRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const settleTimerRef = useRef<number | null>(null);

  const getNearestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 0;
    const trackLeft = track.scrollLeft;
    let bestIdx = 0;
    let bestDist = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft - trackLeft);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, []);

  const scrollToSlide = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(products.length - 1, index));
    const slide = track.children[clamped] as HTMLElement | undefined;
    if (!slide) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: slide.offsetLeft,
      behavior: prefersReduced ? "auto" : "smooth",
    });
    setActiveIndex(clamped);
  }, [products.length]);

  const handleSettle = useCallback(() => {
    const idx = getNearestIndex();
    setActiveIndex(idx);
    if (idx !== lastSettledRef.current) {
      lastSettledRef.current = idx;
      setStatusMessage(`Slide ${idx + 1} of ${products.length}`);
    }
  }, [getNearestIndex, products.length]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const supportsScrollEnd = "onscrollend" in HTMLElement.prototype;

    const onScroll = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        setActiveIndex(getNearestIndex());
      });
      if (!supportsScrollEnd) {
        if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
        settleTimerRef.current = window.setTimeout(handleSettle, 160);
      }
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    if (supportsScrollEnd) {
      track.addEventListener("scrollend", handleSettle);
    }
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (supportsScrollEnd) {
        track.removeEventListener("scrollend", handleSettle);
      }
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (settleTimerRef.current !== null) window.clearTimeout(settleTimerRef.current);
    };
  }, [getNearestIndex, handleSettle]);

  const goPrev = () => {
    const target = activeIndex <= 0 ? products.length - 1 : activeIndex - 1;
    scrollToSlide(target);
  };

  const goNext = () => {
    const target = activeIndex >= products.length - 1 ? 0 : activeIndex + 1;
    scrollToSlide(target);
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="New Launches"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-2">
            Fresh from the Loom
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-maroon leading-tight">
            New Launches
          </h2>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous new launch"
              className="inline-flex items-center justify-center min-w-11 min-h-11 rounded-full border border-gold-border text-charcoal hover:border-maroon hover:text-maroon hover:bg-cream transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next new launch"
              className="inline-flex items-center justify-center min-w-11 min-h-11 rounded-full border border-gold-border text-charcoal hover:border-maroon hover:text-maroon hover:bg-cream transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <Link
            href="/collections/new-launches"
            className="inline-flex items-center justify-center min-h-11 px-5 border border-maroon text-maroon text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon hover:text-ivory transition-colors rounded-[2px] whitespace-nowrap"
          >
            View All
          </Link>
        </div>
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="New launch products"
        className="carousel-track pb-3"
      >
        {products.map((product, idx) => (
          <div
            key={product.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${products.length}`}
            className="flex-none w-[74%] sm:w-[45%] lg:w-[calc((100%-3.75rem)/4)] snap-start"
          >
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Carousel markers */}
      <nav aria-label="Choose a new launch slide" className="mt-5 flex items-center justify-center gap-1">
        {products.map((product, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Go to ${product.name}`}
              aria-current={isActive ? "true" : undefined}
              className="inline-flex items-center justify-center min-w-7 min-h-7 p-1.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? "w-6 bg-maroon outline outline-1 outline-offset-2 outline-gold"
                    : "w-2 bg-gold/55 hover:bg-gold"
                }`}
              />
            </button>
          );
        })}
      </nav>

      <p className="visually-hidden" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </section>
  );
}
