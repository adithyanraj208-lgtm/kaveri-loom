"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SITE } from "@/data/site";

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = SITE.announcements.length;

  useEffect(() => {
    if (paused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <div
      className="bg-maroon text-ivory border-b border-gold/40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-2 sm:px-6 flex items-center justify-between min-h-10 gap-2">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous announcement"
          className="inline-flex items-center justify-center min-w-9 min-h-9 text-ivory/80 hover:text-gold-light transition-colors shrink-0"
        >
          <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <p
          className="text-xs sm:text-[13px] tracking-wide text-center font-normal leading-snug py-1.5"
          aria-live="off"
        >
          {SITE.announcements[index]}
        </p>
        <button
          type="button"
          onClick={next}
          aria-label="Next announcement"
          className="inline-flex items-center justify-center min-w-9 min-h-9 text-ivory/80 hover:text-gold-light transition-colors shrink-0"
        >
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
