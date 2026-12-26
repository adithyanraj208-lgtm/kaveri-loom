import type { MetadataRoute } from "next";
import { CATEGORIES, POLICIES, SITE } from "@/data/site";
import { PRODUCTS } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/collections/all",
    "/collections/new-launches",
    "/collections/immediate-dispatch",
    "/collections/buy-1-get-1",
    "/cart",
    "/checkout",
    "/search",
    "/wishlist",
    "/contact",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE.domain}${route}`,
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...CATEGORIES.map((c) => ({
      url: `${SITE.domain}/collections/${c.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...PRODUCTS.map((p) => ({
      url: `${SITE.domain}/products/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...Object.keys(POLICIES).map((slug) => ({
      url: `${SITE.domain}/policies/${slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
