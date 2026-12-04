import Link from "next/link";
import type { WholesaleProduct } from "@/data/products";
import { ProductPhoto } from "@/components/product-photo";
import { getWhatsAppHref, productWhatsAppMessage } from "@/config/site";

type Props = { product: WholesaleProduct };

export function ProductCard({ product }: Props) {
  const fullName = `${product.name} – ${product.size}`;
  const whatsappHref = getWhatsAppHref(productWhatsAppMessage(fullName));
  const query = new URLSearchParams({ product: fullName }).toString();

  return (
    <article className="product-card">
      <Link href={`/wholesale-enquiry?${query}`} className="product-card-image-link" aria-label={`Enquire about ${fullName}`}>
        <ProductPhoto images={product.images} alt={product.alt} />
      </Link>
      <div className="product-card-content">
        <span className="eyebrow">{product.category === "toran" ? "TORAN COLLECTION" : "LATKAN COLLECTION"}</span>
        <h3>{product.name}</h3>
        <p className="product-size">{product.size}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-card-actions">
          <Link className="button button-primary button-small" href={`/wholesale-enquiry?${query}`}>Enquire About This Size</Link>
          {whatsappHref ? (
            <a className="product-whatsapp-link" href={whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
          ) : (
            <span className="product-whatsapp-link is-disabled" aria-disabled="true">WhatsApp</span>
          )}
        </div>
      </div>
    </article>
  );
}