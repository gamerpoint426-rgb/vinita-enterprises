import { existsSync } from "node:fs";
import { join } from "node:path";
import { SITE_NAME, SITE_URL } from "@/config/site";

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return new URL(normalized, SITE_URL).toString();
}

export function productJsonLd(product: {
  name: string;
  size: string;
  description: string;
  images: string[];
}) {
  const availableImages = product.images
    .filter((image) => existsSync(join(process.cwd(), "public", image.replace(/^\//, ""))))
    .map((image) => canonicalUrl(image));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} – ${product.size}`,
    description: product.description,
    ...(availableImages.length ? { image: availableImages } : {}),
    brand: { "@type": "Brand", name: SITE_NAME },
    manufacturer: { "@type": "Organization", name: SITE_NAME },
    category: "Traditional Indian artificial flower decoration",
  };
}
