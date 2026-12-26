import Link from "next/link";
import { Instagram, MapPin, MessageCircle, Phone, Mail } from "lucide-react";
import { CATEGORIES, SITE } from "@/data/site";
import { buildWhatsAppUrl } from "@/lib/format";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#231919] text-ivory/90 border-t-2 border-gold/70 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-serif text-3xl text-ivory tracking-wide">
                {SITE.brandName}
              </span>
            </Link>
            <p className="text-sm text-ivory/75 leading-relaxed max-w-xs">
              {SITE.tagline} Crafted in small batches celebrating South Indian silhouettes and breathable fabrics.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${SITE.brandName} on Instagram`}
                className="inline-flex items-center justify-center min-w-11 min-h-11 border border-gold/50 rounded-[2px] text-gold-light hover:bg-gold hover:text-charcoal transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(`Hello ${SITE.brandName}, I have a question about your collection.`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Message ${SITE.brandName} on WhatsApp`}
                className="inline-flex items-center justify-center min-w-11 min-h-11 border border-gold/50 rounded-[2px] text-gold-light hover:bg-gold hover:text-charcoal transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-serif text-xl text-gold-light mb-4">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/collections/all" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                  All Collections
                </Link>
              </li>
              <li>
                <Link href="/collections/new-launches" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                  New Launches
                </Link>
              </li>
              <li>
                <Link href="/collections/immediate-dispatch" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                  Immediate Dispatch
                </Link>
              </li>
              <li>
                <Link href="/collections/buy-1-get-1" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                  Buy 1 Get 1 Edit
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                  Shopping Bag
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories & Policies */}
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-xl text-gold-light mb-4">Policies</h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/policies/shipping" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link href="/policies/returns" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                    Returns &amp; Exchanges
                  </Link>
                </li>
                <li>
                  <Link href="/policies/privacy" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/policies/terms" className="text-ivory/80 hover:text-gold-light inline-block py-0.5">
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.12em] text-gold-light/85 mb-2">
                Signature Categories
              </h3>
              <p className="text-xs text-ivory/65 leading-relaxed">
                {CATEGORIES.map((c, idx) => (
                  <span key={c.slug}>
                    <Link href={`/collections/${c.slug}`} className="hover:text-gold-light">
                      {c.shortName}
                    </Link>
                    {idx < CATEGORIES.length - 1 ? " · " : ""}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-serif text-xl text-gold-light mb-4">Visit &amp; Contact</h2>
            <ul className="space-y-3 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {SITE.store.addressLine1},<br />
                  {SITE.store.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold-light shrink-0" aria-hidden="true" />
                <a href={`tel:${SITE.store.phone.replace(/\s/g, "")}`} className="hover:text-gold-light">
                  {SITE.store.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold-light shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="hover:text-gold-light break-all">
                  {SITE.email}
                </a>
              </li>
            </ul>
            <p className="text-xs text-ivory/60 mt-4">{SITE.store.hours}</p>
            <Link
              href="/contact"
              className="inline-block mt-3 text-xs uppercase tracking-[0.1em] text-gold-light underline underline-offset-4 hover:text-ivory"
            >
              Directions &amp; Enquiry
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-gold/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/65">
          <p>&copy; {year} {SITE.brandName}. All rights reserved.</p>
          <p>Demo storefront &middot; Edit brand details in /data/site.ts</p>
        </div>
      </div>
    </footer>
  );
}
