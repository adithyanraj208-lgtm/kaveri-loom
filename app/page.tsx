import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { CATEGORIES, SITE } from "@/data/site";
import { PRODUCTS } from "@/data/products";
import { NewLaunchesCarousel } from "@/components/NewLaunchesCarousel";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { NewsletterForm } from "@/components/NewsletterForm";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  const newLaunches = PRODUCTS.filter((p) => p.isNew).sort(
    (a, b) => a.featuredRank - b.featuredRank
  );

  return (
    <>
      {/* 3. Full-Width Hero */}
      <section className="relative w-full overflow-hidden bg-[#2b151a] text-ivory">
        <div className="mx-auto max-w-[1600px] grid grid-cols-1 lg:grid-cols-12 min-h-[540px] lg:min-h-[640px]">
          {/* Left editorial copy column */}
          <div className="lg:col-span-6 flex flex-col justify-center px-5 sm:px-10 lg:px-14 xl:px-20 py-10 sm:py-14 lg:py-20 relative z-10 bg-gradient-to-b from-[#33141c] via-[#3a161f] to-[#2b1218]">
            <p className="text-xs uppercase tracking-[0.22em] text-gold-light mb-3 sm:mb-4">
              {SITE.brandName} &middot; South Indian Boutique
            </p>
            <h1 className="font-serif text-[clamp(2.2rem,4.8vw,4.35rem)] font-normal leading-[1.06] tracking-[0.01em] text-ivory max-w-xl">
              Heirloom grace, sewn for the rhythm of today.
            </h1>
            <p className="mt-4 sm:mt-5 text-[14px] sm:text-base text-ivory/80 leading-relaxed max-w-md font-light">
              Small-batch silk half sarees, breathable Chanderi anarkalis, and soft cotton ensembles tailored from 2XS to 4XL.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/collections/all"
                className="inline-flex items-center justify-center gap-2 min-h-11 sm:min-h-12 px-7 sm:px-8 bg-gold text-[#231919] text-xs uppercase tracking-[0.14em] font-medium hover:bg-gold-light transition-colors rounded-[2px]"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/collections/immediate-dispatch"
                className="inline-flex items-center justify-center min-h-11 sm:min-h-12 px-5 sm:px-6 border border-gold-light/70 text-ivory text-xs uppercase tracking-[0.12em] hover:bg-ivory/10 transition-colors rounded-[2px]"
              >
                Immediate Dispatch
              </Link>
            </div>

            {/* Category quick links */}
            <nav aria-label="Featured categories" className="mt-7 sm:mt-10 pt-5 sm:pt-6 border-t border-gold/30">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs uppercase tracking-[0.12em] text-ivory/80">
                <li>
                  <Link href="/collections/half-saree" className="hover:text-gold-light underline-offset-4 hover:underline">
                    Half Saree
                  </Link>
                </li>
                <li>
                  <Link href="/collections/anarkali" className="hover:text-gold-light underline-offset-4 hover:underline">
                    Anarkali
                  </Link>
                </li>
                <li>
                  <Link href="/collections/kurti-set" className="hover:text-gold-light underline-offset-4 hover:underline">
                    3-Piece Kurti Set
                  </Link>
                </li>
                <li>
                  <Link href="/collections/skirt-and-top" className="hover:text-gold-light underline-offset-4 hover:underline">
                    Skirt &amp; Top
                  </Link>
                </li>
                <li>
                  <Link href="/collections/kids" className="hover:text-gold-light underline-offset-4 hover:underline">
                    Kids
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Right dual editorial photography (LCP image prioritized) */}
          <div className="lg:col-span-6 grid grid-cols-2 min-h-[280px] sm:min-h-[420px] lg:min-h-full relative">
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src="/products/hero-maroon-saree.webp"
                alt="Indian woman draped in a rich temple maroon silk saree"
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b1218]/40 via-transparent to-transparent pointer-events-none" />
            </div>
            <div className="relative w-full h-full overflow-hidden border-l border-gold/40">
              <Image
                src="/products/hero-kasavu-saree.webp"
                alt="South Indian woman wearing an ivory and antique gold kasavu silk saree"
                fill
                priority
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2b1218]/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Thin gold hairline accent */}
      <div className="gold-rule" aria-hidden="true" />

      {/* 4. New Launches Carousel */}
      <Reveal>
        <NewLaunchesCarousel products={newLaunches} />
      </Reveal>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="gold-rule" aria-hidden="true" />
      </div>

      {/* 5. Signature Styles Grid (8 categories) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-2">
              Curated Wardrobe
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-maroon leading-tight">
              Signature Styles
            </h2>
            <p className="text-sm sm:text-base text-muted mt-3">
              Explore eight foundational silhouettes designed for temple mornings, family gatherings, and effortless daily grace.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6">
          {CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.slug} delay={Math.min(idx * 0.04, 0.24)}>
              <Link
                href={`/collections/${cat.slug}`}
                className="group block relative aspect-[3/4] overflow-hidden rounded-[4px] bg-cream boutique-card-border shadow-[0_4px_18px_rgba(43,37,35,0.05)]"
              >
                <Image
                  src={cat.image}
                  alt={cat.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  loading="lazy"
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f1214]/90 via-[#1f1214]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-ivory leading-tight">
                      {cat.name}
                    </h3>
                    <span className="inline-block mt-1 text-[11px] uppercase tracking-[0.12em] text-gold-light border-b border-gold-light/60 pb-0.5">
                      Explore
                    </span>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-gold-light shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Buy 1 Get 1 Strip — Shop by Size (2XS to 4XL) */}
      <section
        aria-labelledby="bogo-heading"
        className="bg-maroon text-ivory relative overflow-hidden border-y border-gold/50"
      >
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <Image
            src="/products/hero-silk-brocade.webp"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover"
          />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-lg">
                <p className="text-xs uppercase tracking-[0.2em] text-gold-light mb-2">
                  Inclusive Sizing Edit
                </p>
                <h2
                  id="bogo-heading"
                  className="font-serif text-3xl sm:text-4xl lg:text-[44px] leading-tight text-ivory"
                >
                  Buy 1 Get 1 — Shop by Size
                </h2>
                <p className="mt-3 text-sm sm:text-base text-ivory/80 leading-relaxed">
                  Select your size from 2XS to 4XL to discover curated cotton sets, dresses, loungewear, and festive favourites available in our Buy 1 Get 1 edit.
                </p>
              </div>

              <div className="flex flex-col items-start lg:items-end gap-4">
                <ul className="flex flex-wrap gap-2 sm:gap-2.5 lg:justify-end">
                  {SITE.sizes.map((size) => (
                    <li key={size}>
                      <Link
                        href={`/collections/buy-1-get-1?size=${encodeURIComponent(size)}`}
                        className="inline-flex items-center justify-center min-w-[52px] min-h-11 px-3 border border-gold-light/70 bg-[#4f141e]/85 text-ivory text-xs uppercase tracking-[0.08em] font-medium hover:bg-gold hover:text-[#231919] hover:border-gold transition-colors rounded-[2px]"
                      >
                        {size}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/collections/buy-1-get-1"
                  className="text-xs uppercase tracking-[0.14em] text-gold-light hover:text-ivory underline underline-offset-4"
                >
                  View all Buy 1 Get 1 styles
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Customer Reviews Carousel */}
      <Reveal>
        <ReviewsCarousel />
      </Reveal>

      {/* 8. Visit Our Store */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-cream/70 boutique-card-border rounded-[4px] overflow-hidden shadow-[0_8px_28px_rgba(43,37,35,0.05)]">
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px]">
              <Image
                src="/products/half-saree-chettinad.webp"
                alt="Traditional South Indian wooden boutique setting with silk saree"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                loading="lazy"
                className="object-cover object-center"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-xs uppercase tracking-[0.18em] text-gold font-medium mb-2">
                Visit Our Store
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-maroon leading-tight">
                {SITE.store.name}
              </h2>
              <p className="text-sm sm:text-base text-muted mt-3 max-w-lg leading-relaxed">
                Experience our weaves in person, explore custom blouse tailoring, and enjoy relaxed one-on-one styling assistance.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-gold/30 pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-maroon shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-medium text-charcoal mb-0.5">Address</p>
                    <p className="text-muted leading-relaxed">
                      {SITE.store.addressLine1}
                      <br />
                      {SITE.store.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-maroon shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-charcoal mb-0.5">Phone &amp; WhatsApp</p>
                      <a
                        href={`tel:${SITE.store.phone.replace(/\s/g, "")}`}
                        className="text-maroon hover:underline"
                      >
                        {SITE.store.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-maroon shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-charcoal mb-0.5">Hours</p>
                      <p className="text-muted">{SITE.store.hours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE.store.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-11 px-6 bg-maroon text-ivory text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon-dark transition-colors rounded-[2px]"
                >
                  Open in Maps
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center min-h-11 px-6 border border-maroon text-maroon text-xs uppercase tracking-[0.12em] font-medium hover:bg-maroon/5 transition-colors rounded-[2px]"
                >
                  Contact Boutique
                </Link>
              </div>
              <p className="mt-4 text-xs text-muted italic">{SITE.store.note}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 9. Short Brand Mission */}
      <section className="bg-cream/60 border-y border-gold/25">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 text-center">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.2em] text-gold font-medium mb-3">
              {SITE.mission.eyebrow}
            </p>
            <div className="w-12 h-px bg-gold mx-auto mb-6" aria-hidden="true" />
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-maroon leading-snug">
              {SITE.mission.heading}
            </h2>
            <p className="mt-5 text-[15px] sm:text-base text-muted leading-relaxed">
              {SITE.mission.body}
            </p>
            <div className="w-12 h-px bg-gold mx-auto mt-7" aria-hidden="true" />
          </Reveal>
        </div>
      </section>

      {/* 10. Newsletter Form */}
      <Reveal>
        <NewsletterForm />
      </Reveal>
    </>
  );
}
