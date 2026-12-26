"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { CATEGORIES, SITE } from "@/data/site";
import { useStore } from "@/lib/store";

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, hydrated, openCart, openSearch } = useStore();
  const [dropdownPinned, setDropdownPinned] = useState(false);
  const [dropdownHover, setDropdownHover] = useState(false);
  const dropdownOpen = dropdownPinned || dropdownHover;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownPinned(false);
        setDropdownHover(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownPinned(false);
        setDropdownHover(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Close menus on route change
  useEffect(() => {
    setDropdownPinned(false);
    setDropdownHover(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Sync native <dialog> for mobile slide-in navigation drawer
  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    if (mobileMenuOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [mobileMenuOpen]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isOutside =
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom;
    if (isOutside) setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-ivory/97 backdrop-blur-[2px] border-b border-gold/30">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-[72px] gap-2">
          {/* Mobile menu trigger */}
          <div className="flex items-center lg:hidden">
            <button
              ref={mobileTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex items-center justify-center min-w-11 min-h-11 -ml-1 text-charcoal hover:text-maroon transition-colors"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group py-1"
            aria-label={`${SITE.brandName} Home`}
          >
            <span className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-[2px] border border-gold text-maroon font-serif text-base font-medium tracking-wider group-hover:bg-maroon group-hover:text-ivory group-hover:border-maroon transition-colors">
              {SITE.brandMonogram}
            </span>
            <span className="font-serif text-[22px] sm:text-[26px] font-medium tracking-[0.04em] text-maroon leading-none whitespace-nowrap">
              {SITE.brandName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
            <Link
              href="/"
              className={`text-sm tracking-[0.06em] uppercase py-2 transition-colors border-b ${
                pathname === "/"
                  ? "text-maroon border-gold"
                  : "text-charcoal border-transparent hover:text-maroon hover:border-gold/60"
              }`}
            >
              Home
            </Link>

            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownHover(true)}
              onMouseLeave={() => setDropdownHover(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownPinned((pinned) => !pinned)}
                aria-expanded={dropdownOpen}
                aria-controls="desktop-collection-menu"
                className={`inline-flex items-center gap-1 text-sm tracking-[0.06em] uppercase py-2 transition-colors border-b ${
                  pathname.startsWith("/collections") && pathname !== "/collections/immediate-dispatch"
                    ? "text-maroon border-gold"
                    : "text-charcoal border-transparent hover:text-maroon hover:border-gold/60"
                }`}
              >
                Collection
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen ? (
                <div
                  id="desktop-collection-menu"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[34rem] z-50"
                >
                  <div className="bg-ivory border border-gold-border rounded-[4px] shadow-[0_18px_44px_rgba(43,37,35,0.12)] p-6">
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-line">
                      <span className="font-serif text-lg text-maroon">Signature Styles</span>
                      <Link
                        href="/collections/all"
                        className="text-xs uppercase tracking-[0.08em] text-muted hover:text-maroon underline underline-offset-4"
                      >
                        View All 32 Pieces
                      </Link>
                    </div>
                    <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                      {CATEGORIES.map((cat) => (
                        <li key={cat.slug}>
                          <Link
                            href={`/collections/${cat.slug}`}
                            className="flex items-center justify-between py-2 text-sm text-charcoal hover:text-maroon transition-colors"
                          >
                            <span>{cat.name}</span>
                            <span className="text-gold text-xs" aria-hidden="true">
                              →
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 pt-3 border-t border-line flex items-center gap-6 text-xs uppercase tracking-[0.08em]">
                      <Link
                        href="/collections/new-launches"
                        className="text-maroon hover:text-maroon-dark font-medium"
                      >
                        New Launches
                      </Link>
                      <Link
                        href="/collections/buy-1-get-1"
                        className="text-maroon hover:text-maroon-dark font-medium"
                      >
                        Buy 1 Get 1 Edit
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            <Link
              href="/collections/immediate-dispatch"
              className={`text-sm tracking-[0.06em] uppercase py-2 transition-colors border-b whitespace-nowrap ${
                pathname === "/collections/immediate-dispatch"
                  ? "text-maroon border-gold"
                  : "text-charcoal border-transparent hover:text-maroon hover:border-gold/60"
              }`}
            >
              Immediate Dispatch
            </Link>

            <Link
              href="/contact"
              className={`text-sm tracking-[0.06em] uppercase py-2 transition-colors border-b ${
                pathname === "/contact"
                  ? "text-maroon border-gold"
                  : "text-charcoal border-transparent hover:text-maroon hover:border-gold/60"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search products"
              className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:text-maroon transition-colors"
            >
              <Search className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
            </button>

            <Link
              href="/wishlist"
              aria-label={`Wishlist${hydrated && wishlist.length > 0 ? `, ${wishlist.length} saved` : ""}`}
              className="relative inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:text-maroon transition-colors"
            >
              <Heart className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
              {hydrated && wishlist.length > 0 ? (
                <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-gold text-charcoal text-[10px] font-semibold flex items-center justify-center leading-none">
                  {wishlist.length}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping bag${hydrated && cartCount > 0 ? `, ${cartCount} items` : ""}`}
              className="relative inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:text-maroon transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px]" strokeWidth={1.7} aria-hidden="true" />
              {hydrated && cartCount > 0 ? (
                <span className="absolute top-1 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-maroon text-ivory text-[10px] font-semibold flex items-center justify-center leading-none">
                  {cartCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile slide-in navigation drawer */}
      <dialog
        ref={mobileDialogRef}
        id="mobile-nav-drawer"
        aria-label="Mobile menu"
        className="drawer-left"
        onClose={() => setMobileMenuOpen(false)}
        onClick={handleBackdropClick}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <span className="font-serif text-2xl text-maroon tracking-wide">
            {SITE.brandName}
          </span>
          <button
            type="button"
            autoFocus
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="inline-flex items-center justify-center min-w-11 min-h-11 text-charcoal hover:text-maroon"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
          <ul className="divide-y divide-line">
            <li>
              <Link
                href="/"
                className="flex items-center min-h-12 text-base text-charcoal hover:text-maroon"
              >
                Home
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setMobileCollectionsOpen((v) => !v)}
                aria-expanded={mobileCollectionsOpen}
                aria-controls="mobile-collection-list"
                className="w-full flex items-center justify-between min-h-12 text-base text-charcoal hover:text-maroon"
              >
                <span>Collection</span>
                <ChevronDown
                  className={`w-4 h-4 text-gold transition-transform ${
                    mobileCollectionsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileCollectionsOpen ? (
                <ul id="mobile-collection-list" className="pb-3 pl-3 space-y-1">
                  <li>
                    <Link
                      href="/collections/all"
                      className="flex items-center min-h-11 text-sm font-medium text-maroon"
                    >
                      All Collections
                    </Link>
                  </li>
                  {CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/collections/${cat.slug}`}
                        className="flex items-center min-h-11 text-sm text-muted hover:text-maroon"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/collections/new-launches"
                      className="flex items-center min-h-11 text-sm text-maroon"
                    >
                      New Launches
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/collections/buy-1-get-1"
                      className="flex items-center min-h-11 text-sm text-maroon"
                    >
                      Buy 1 Get 1 Edit
                    </Link>
                  </li>
                </ul>
              ) : null}
            </li>
            <li>
              <Link
                href="/collections/immediate-dispatch"
                className="flex items-center min-h-12 text-base text-charcoal hover:text-maroon"
              >
                Immediate Dispatch
              </Link>
            </li>
            <li>
              <Link
                href="/wishlist"
                className="flex items-center justify-between min-h-12 text-base text-charcoal hover:text-maroon"
              >
                <span>Wishlist</span>
                {hydrated && wishlist.length > 0 ? (
                  <span className="text-xs bg-gold/25 text-charcoal px-2 py-0.5 rounded-full">
                    {wishlist.length}
                  </span>
                ) : null}
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                className="flex items-center justify-between min-h-12 text-base text-charcoal hover:text-maroon"
              >
                <span>Shopping Bag</span>
                {hydrated && cartCount > 0 ? (
                  <span className="text-xs bg-maroon text-ivory px-2 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                ) : null}
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="flex items-center min-h-12 text-base text-charcoal hover:text-maroon"
              >
                Contact &amp; Boutique
              </Link>
            </li>
          </ul>
        </nav>

        <div className="p-5 bg-cream border-t border-line text-xs text-muted space-y-1.5">
          <p className="font-medium text-charcoal">{SITE.tagline}</p>
          <p>{SITE.store.phone}</p>
          <p>{SITE.store.hours}</p>
        </div>
      </dialog>
    </header>
  );
}
