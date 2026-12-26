# Kaveri Loom — South Indian Women's Fashion Boutique

A complete, mobile-first Next.js (App Router) e-commerce storefront designed for a South Indian boutique. Runs with zero databases, zero API keys, and deploys free on Vercel. Orders are confirmed via WhatsApp with a neatly formatted message, and cart/wishlist state is saved in the browser using `localStorage`.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run a production build locally:

```bash
npm run build
npm run start
```

To run linting:

```bash
npm run lint
```

---

## Customise Your Brand (`/data/site.ts`)

All store identity settings live in one file: **`/data/site.ts`**.

Update:
- `brandName`, `brandMonogram`, `tagline`, `description`
- `domain` (your live Vercel or custom domain URL)
- `whatsappNumber` (country code + number, digits only — e.g. `919876543210`)
- `instagramUrl`, `instagramHandle`, `email`
- `store` (showroom name, address, phone, hours, Google Maps link)
- `announcements` (rotating top announcement bar messages)
- `mission` (homepage heritage mission copy)
- `reviews` (replace the placeholder **"Sample review"** entries with real customer reviews)
- `POLICIES` (currently marked **"Draft - edit before launch"** — review and customise shipping, returns, privacy, and terms before going live)

---

## Manage Products & Prices (`/data/products.ts`)

All 32 products (4 in each of the 8 Signature Styles) are defined in **`/data/products.ts`**.

Each product has:
- `id`, `slug`, `name`, `category`, `categoryLabel`
- `price`, `oldPrice` (Indian rupees; discount % is calculated automatically)
- `sizes` (adult sizes `2XS`–`4XL`, or kids age sizes)
- `colour`, `fabric`, `care`, `description`
- `images[]` (paths inside `/public/products/`, e.g. `["/products/my-kurti-1.webp", "/products/my-kurti-2.webp"]`)
- `dispatchType`: `"Immediate Dispatch"` or `"Made to Order"`
- `inStock`: `true` or `false` (displays a **Sold Out** state automatically)
- `isNew`: `true` appears in the **New Launches** homepage carousel
- `isBogo`: `true` appears in the **Buy 1 Get 1** collection strip

---

## Replace Product Photos

1. Export your product photos in a **3:4 portrait aspect ratio** (recommended size: `750 × 1000 px` or `900 × 1200 px`) as **WebP** for fast loading.
2. Save them into **`/public/products/`**.
3. Update the matching `images: [...]` array in `/data/products.ts` (and category cover images in `CATEGORIES` inside `/data/site.ts`).
4. Note: Eight products currently use clean branded editorial placeholders because no visually verified stock match was found during setup. Replace those with your own photography before launch. Full photo attributions are listed in **`/IMAGE_CREDITS.md`**.

---

## Deploy to Vercel (Free, No API Keys)

1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. Sign in to [vercel.com](https://vercel.com) and click **Add New Project**.
3. Import your repository — Vercel auto-detects **Next.js**.
4. Leave environment variables empty (no API keys required).
5. Click **Deploy**.
6. Once deployed, update `domain` in `/data/site.ts` to your live URL so SEO metadata, Open Graph tags, and `sitemap.xml` point to your domain.

---

## Project Structure

```text
app/
  page.tsx                    # Homepage (11 sections)
  collections/[category]/     # Collection grid, sidebar/drawer filters, sorting
  products/[slug]/            # Product detail, zoom gallery, size chart, WhatsApp CTA
  cart/                       # Full shopping bag page
  checkout/                   # Validated delivery form + WhatsApp order launcher
  search/                     # Search page
  wishlist/                   # Saved wishlist page
  contact/                    # Store details + demo enquiry form
  policies/[slug]/            # Draft Shipping, Returns, Privacy & Terms pages
  not-found.tsx               # Custom branded 404
components/                   # Header, CartDrawer, SearchModal, ProductCard, Carousels, etc.
data/
  site.ts                     # All brand details, categories, reviews & draft policies
  products.ts                 # 32 products with prices, stock & images
lib/
  format.ts                   # INR currency, discount %, WhatsApp URL helpers
  store.tsx                   # localStorage-backed cart & wishlist context
public/products/              # Optimized 3:4 WebP photos & branded placeholders
IMAGE_CREDITS.md              # Source links for all Pexels photos
```
