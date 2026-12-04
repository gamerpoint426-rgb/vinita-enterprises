"use client";
import { useEffect, useState } from "react";
import type { WholesaleProduct } from "@/data/products";
import { ProductPhoto } from "@/components/product-photo";

type Props = { product: WholesaleProduct };
export function ProductCard({ product }: Props) {
  const [open, setOpen] = useState(false);
  const fullName = `${product.name} – ${product.size}`;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);

  return <>
    <article className="product-card product-card-traditional">
      <button type="button" className="product-card-image-link" onClick={() => setOpen(true)} aria-label={`View ${fullName}`}>
        <ProductPhoto images={product.images} alt={product.alt} />
        <span className="photo-view-label">View details <span aria-hidden="true">↗</span></span>
      </button>
      <div className="product-card-content">
        <span className="eyebrow">{product.category === "toran" ? "TORAN COLLECTION" : "LATKAN COLLECTION"}</span>
        <h3>{product.name}</h3>
        <p className="product-size">{product.size}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-card-actions">
          <button className="button button-primary button-small" type="button" onClick={() => setOpen(true)}>View Product Details <span aria-hidden="true">↗</span></button>
        </div>
      </div>
    </article>
    {open && <div className="product-modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title">
        <button className="modal-close" type="button" onClick={() => setOpen(false)} aria-label="Close product details">×</button>
        <div className="product-modal-photo"><ProductPhoto images={product.images} alt={product.alt} /></div>
        <div className="product-modal-copy">
          <span className="eyebrow">VINITA ENTERPRISES · MANUFACTURER</span>
          <h2 id="product-modal-title">{product.name}</h2>
          <p className="product-size">{product.size}</p>
          <p>{product.description}</p>
          <p className="modal-wholesale-note">Wholesale supply only · Target order quantity 400–500+ pieces</p>
          <p className="modal-contact-note">For product and bulk supply discussions, use the contact details on our Contact page.</p>
          <a className="button button-primary" href="/contact-us">Contact Our Business <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </div>}
  </>;
}
