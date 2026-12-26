"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { SITE } from "@/data/site";

export function ReviewsCarousel() {
  const reviews = SITE.reviews;
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const lastSettledRef = useRef(0);

  const getNearestIndex = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return 0;
    const left = track.scrollLeft;
    let best = 0;
    let dist = Infinity;
    Array.from(track.children).forEach((child, idx) => {
      const d = Math.abs((child as HTMLElement).offsetLeft - left);
      if (d < dist) {
        dist = d;
        best = idx;
      }
    });
    return best;
  }, []);

  const scrollTo = useCallback(
    (idx: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(reviews.length - 1, idx));
      const slide = track.children[clamped] as HTMLElement | undefined;
      if (!slide) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: slide.offsetLeft, behavior: reduced ? "auto" : "smooth" });
      setActiveIndex(clamped);
    },
    [reviews.length]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const supportsScrollEnd = "onscrollend" in HTMLElement.prototype;
    let timer: number | undefined;
    const onSettle = () => {
      const idx = getNearestIndex();
      setActiveIndex(idx);
      if (idx !== lastSettledRef.current) {
        lastSettledRef.current = idx;
        setStatusMessage(`Review ${idx + 1} of ${reviews.length}`);
      }
    };
    const onScroll = () => {
      setActiveIndex(getNearestIndex());
      if (!supportsScrollEnd) {
        if (timer !== undefined) window.clearTimeout(timer);
        timer = window.setTimeout(onSettle, 160);
      }
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    if (supportsScrollEnd) track.addEventListener("scrollend", onSettle);
    return () => {
      track.removeEventListener("scroll", onScroll);
      if (supportsScrollEnd) track.removeEventListener("scrollend", onSettle);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [getNearestIndex, reviews.length]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Customer Reviews"
      className="bg-cream/70 border-y border-gold/25 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-2">
              Kind Words
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-maroon leading-tight">
              Loved by Our Patrons
            </h2>
            <p className="text-xs text-muted mt-1.5">
              Placeholder testimonials shown for layout preview — replace with verified customer reviews before launch.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => scrollTo(activeIndex <= 0 ? reviews.length - 1 : activeIndex - 1)}
              aria-label="Previous review"
              className="inline-flex items-center justify-center min-w-11 min-h-11 rounded-full border border-gold-border bg-ivory text-charcoal hover:border-maroon hover:text-maroon transition-colors"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo(activeIndex >= reviews.length - 1 ? 0 : activeIndex + 1)}
              aria-label="Next review"
              className="inline-flex items-center justify-center min-w-11 min-h-11 rounded-full border border-gold-border bg-ivory text-charcoal hover:border-maroon hover:text-maroon transition-colors"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Customer review cards"
          className="carousel-track pb-2"
        >
          {reviews.map((rev, idx) => (
            <article
              key={rev.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${reviews.length}`}
              className="flex-none w-[88%] sm:w-[48%] lg:w-[calc((100%-2.5rem)/3)] snap-start flex flex-col bg-ivory boutique-card-border rounded-[4px] p-6 shadow-[0_4px_18px_rgba(43,37,35,0.04)]"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-0.5 text-gold" aria-label={`${rev.rating} out of 5 stars`}>
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" aria-hidden="true" />
                  ))}
                </div>
                <span className="text-[11px] uppercase tracking-[0.08em] px-2 py-0.5 bg-parchment/80 text-charcoal rounded-[2px] border border-gold-border">
                  Sample review
                </span>
              </div>

              <blockquote className="font-serif text-[20px] leading-relaxed text-charcoal flex-1">
                &ldquo;{rev.text}&rdquo;
              </blockquote>

              <div className="mt-5 pt-4 border-t border-line flex items-baseline justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-maroon">{rev.name}</p>
                  <p className="text-xs text-muted">{rev.location}</p>
                </div>
                <span className="text-xs text-muted italic">{rev.product}</span>
              </div>
            </article>
          ))}
        </div>

        <nav aria-label="Choose a review" className="mt-6 flex items-center justify-center gap-1">
          {reviews.map((rev, idx) => (
            <button
              key={rev.id}
              type="button"
              onClick={() => scrollTo(idx)}
              aria-label={`Go to review by ${rev.name}`}
              aria-current={idx === activeIndex ? "true" : undefined}
              className="inline-flex items-center justify-center min-w-7 min-h-7 p-1.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-200 ${
                  idx === activeIndex
                    ? "w-6 bg-maroon outline outline-1 outline-offset-2 outline-gold"
                    : "w-2 bg-gold/55 hover:bg-gold"
                }`}
              />
            </button>
          ))}
        </nav>

        <p className="visually-hidden" role="status" aria-live="polite">
          {statusMessage}
        </p>
      </div>
    </section>
  );
}
