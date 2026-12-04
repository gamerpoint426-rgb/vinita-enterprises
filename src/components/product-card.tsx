"use client";
import { useState } from "react";
import type { WholesaleProduct } from "@/data/products";
import { ProductPhoto } from "@/components/product-photo";
import { getWhatsAppHref, productWhatsAppMessage } from "@/config/site";

type Props = { product: WholesaleProduct };
export function ProductCard({ product }: Props) {
  const [open, setOpen] = useState(false);
  const fullName = `${product.name} – ${product.size}`;
  const href = getWhatsAppHref(productWhatsAppMessage(fullName));
  return <>
    <article className="product-card product-card-traditional">
      <button type="button" className="product-card-image-link" onClick={() => setOpen(true)} aria-label={`View ${fullName}`}><ProductPhoto images={product.images} alt={product.alt} /></button>
      <div className="product-card-content">
        <span className="eyebrow">{product.category === "toran" ? "TORAN COLLECTION" : "LATKAN COLLECTION"}</span>
        <h3>{product.name}</h3><p className="product-size">{product.size}</p><p className="product-description">{product.description}</p>
        <div className="product-card-actions"><button className="button button-primary button-small" onClick={() => setOpen(true)}>View Product</button>{href ? <a className="product-whatsapp-link" href={href} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp ↗</a> : <span className="product-whatsapp-link is-disabled">Add WhatsApp number</span>}</div>
      </div>
    </article>
    {open && <div className="product-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}><section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title"><button className="modal-close" onClick={() => setOpen(false)} aria-label="Close product details">×</button><div className="product-modal-photo"><ProductPhoto images={product.images} alt={product.alt} /></div><div className="product-modal-copy"><span className="eyebrow">VINITA ENTERPRISES · WHOLESALE</span><h2 id="product-modal-title">{product.name}</h2><p className="product-size">{product.size}</p><p>{product.description}</p><p className="modal-wholesale-note">Wholesale orders only · Target quantity 400–500+ pieces</p>{href && <a className="button button-primary" href={href} target="_blank" rel="noopener noreferrer">Enquire about this product on WhatsApp ↗</a>}</div></section></div>}
  </>;
}
