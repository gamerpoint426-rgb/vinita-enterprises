import type { WholesaleProduct } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export function ProductGrid({ products }: { products: WholesaleProduct[] }) {
  return <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}