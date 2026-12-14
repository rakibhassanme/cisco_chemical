import type { MetadataRoute } from "next";
import { getPayload } from "payload";
import configPromise from "@payload-config";

export const revalidate = 3600;

const BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
).replace(/\/$/, "");

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/products", changeFrequency: "daily", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.6 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
  { path: "/careers", changeFrequency: "monthly", priority: 0.5 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  try {
    const payload = await getPayload({ config: configPromise });
    const { docs } = await payload.find({
      collection: "products",
      limit: 1000,
      depth: 0,
      sort: "-updatedAt",
    });

    const productEntries: MetadataRoute.Sitemap = docs
      .filter((product) => Boolean(product.slug))
      .map((product) => ({
        url: `${BASE_URL}/products/${product.slug}`,
        lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
        changeFrequency: "weekly",
        priority: 0.8,
      }));

    return [...staticEntries, ...productEntries];
  } catch (error) {
    console.error("sitemap: unable to load products:", error);
    return staticEntries;
  }
}
