import type { WholesaleProduct } from "@/data/products";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
export function ProductGrid({ products }: { products: WholesaleProduct[] }) {
  return <div className="product-grid">{products.map((product, index) => <Reveal key={product.id} delay={(index % 3) * 90}><ProductCard product={product} /></Reveal>)}</div>;
}
