import Link from "next/link";
import { CATEGORIES } from "@/data/site";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 sm:py-32 text-center">
      <p className="text-xs uppercase tracking-[0.22em] text-gold font-medium mb-3">
        Page Not Found
      </p>
      <h1 className="font-serif text-7xl sm:text-8xl text-maroon leading-none">
        404
      </h1>
      <div className="w-12 h-px bg-gold mx-auto my-6" aria-hidden="true" />
      <p className="text-base text-muted leading-relaxed max-w-md mx-auto">
        The weave you are looking for may have moved or sold out. Explore our signature styles below to find something timeless.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center min-h-12 px-7 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark rounded-[2px]"
        >
          Back to Home
        </Link>
        <Link
          href="/collections/all"
          className="inline-flex items-center justify-center min-h-12 px-7 border border-maroon text-maroon text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon/5 rounded-[2px]"
        >
          All Collections
        </Link>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs uppercase tracking-[0.1em] text-muted">
        {CATEGORIES.slice(0, 5).map((cat) => (
          <Link key={cat.slug} href={`/collections/${cat.slug}`} className="hover:text-maroon underline-offset-4 hover:underline">
            {cat.shortName}
          </Link>
        ))}
      </div>
    </div>
  );
}
