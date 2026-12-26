import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, SITE } from "@/data/site";
import { getProductsByCategory } from "@/data/products";
import { CollectionClient } from "@/components/CollectionClient";

const SPECIAL_COLLECTIONS: Record<string, { title: string; description: string }> = {
  all: {
    title: "All Collections",
    description:
      "Browse all 32 small-batch South Indian silhouettes across silk half sarees, anarkalis, 3-piece kurti sets, dresses, loungewear, maternity, and kids' festive wear.",
  },
  "new-launches": {
    title: "New Launches",
    description: "Fresh arrivals woven in rich festive colours and breathable handloom blends.",
  },
  "immediate-dispatch": {
    title: "Immediate Dispatch",
    description:
      "Ready-to-ship styles dispatched same day when ordered before 3 PM IST.",
  },
  "buy-1-get-1": {
    title: "Buy 1 Get 1 Edit",
    description:
      "Inclusive sizes from 2XS to 4XL curated for our seasonal Buy 1 Get 1 offer.",
  },
};

function getCollectionMeta(slug: string) {
  const special = SPECIAL_COLLECTIONS[slug];
  if (special) return special;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (cat) return { title: cat.name, description: cat.description };
  return null;
}

export async function generateStaticParams() {
  return [
    ...Object.keys(SPECIAL_COLLECTIONS).map((category) => ({ category })),
    ...CATEGORIES.map((c) => ({ category: c.slug })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const meta = getCollectionMeta(category);
  if (!meta) return { title: "Collection Not Found" };
  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: `${meta.title} | ${SITE.brandName}`,
      description: meta.description,
    },
  };
}

export default async function CollectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ size?: string }>;
}) {
  const { category } = await params;
  const { size } = await searchParams;
  const meta = getCollectionMeta(category);
  if (!meta) notFound();

  const products = getProductsByCategory(category);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.08em] text-muted mb-6">
        <ol className="flex items-center gap-2 flex-wrap">
          <li>
            <Link href="/" className="hover:text-maroon">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/collections/all" className="hover:text-maroon">
              Collections
            </Link>
          </li>
          {category !== "all" ? (
            <>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-maroon font-medium">
                {meta.title}
              </li>
            </>
          ) : null}
        </ol>
      </nav>

      <header className="max-w-2xl mb-10">
        <h1 className="font-serif text-4xl sm:text-5xl text-maroon leading-tight">
          {meta.title}
        </h1>
        <p className="text-sm sm:text-base text-muted mt-3 leading-relaxed">
          {meta.description}
        </p>
      </header>

      <CollectionClient products={products} initialSize={size || ""} />
    </div>
  );
}
