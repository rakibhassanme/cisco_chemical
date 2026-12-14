import { getPayload } from "payload";
import configPromise from "@payload-config";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cache } from "react";
import { ProductDetailView } from "@/modules/products/ui/views/product-detail-view";
import { Product } from "@/payload-types";
import { getCurrentUser } from "@/modules/auth/actions";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const getProduct = cache(async (slug: string) => {
  const payload = await getPayload({ config: configPromise });

  const { docs: products } = await payload.find({
    collection: "products",
    where: {
      or: [
        {
          slug: {
            equals: slug,
          },
        },
        {
          id: {
            equals: slug,
          },
        },
      ],
    },
    depth: 1,
    limit: 1,
  });

  return (products[0] as Product | undefined) ?? null;
});

function extractText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  if ("text" in node && typeof (node as { text: unknown }).text === "string") {
    return (node as { text: string }).text;
  }
  if (
    "children" in node &&
    Array.isArray((node as { children: unknown[] }).children)
  ) {
    return (node as { children: unknown[] }).children
      .map(extractText)
      .filter(Boolean)
      .join(" ");
  }
  if ("root" in node && typeof (node as { root: unknown }).root === "object") {
    return extractText((node as { root: unknown }).root);
  }
  return "";
}

function productDescription(product: Product) {
  const raw =
    typeof product.description === "string"
      ? product.description
      : extractText(product.description);

  const clean = raw.replace(/\s+/g, " ").trim();

  return clean.length > 0
    ? clean.slice(0, 160)
    : `Buy ${product.name} from Cisco Chemical — certified industrial grade with live stock and bulk pricing.`;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  let product: Product | null = null;
  try {
    product = await getProduct(slug);
  } catch (error) {
    console.error("Product metadata error:", error);
  }

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: false },
    };
  }

  const description = productDescription(product);

  const image =
    typeof product.mainImage === "object" && product.mainImage !== null
      ? product.mainImage.url
      : undefined;

  return {
    title: product.name,
    description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      type: "website",
      title: `${product.name} | Cisco Chemical`,
      description,
      images: image
        ? [{ url: image, alt: product.name }]
        : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const product = await getProduct(slug);

  if (!product) {
    return notFound();
  }

  return (
    <ProductDetailView
      initialProduct={product}
      serverURL={process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000"}
      userRole={user?.role}
    />
  );
}
