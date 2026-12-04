import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";
import { OrnamentalDivider } from "@/components/ornamental-divider";
import { WholesaleBanner } from "@/components/wholesale-banner";
import { toranProducts } from "@/data/products";
import { productJsonLd } from "@/lib/seo";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Artificial Flower Torans – Wholesale Manufacturer in India",
  description: "Vinita Enterprises manufactures traditional artificial flower torans in Nagpur, Maharashtra. Explore 3, 4, 6, 8 and 10 feet sizes for wholesale traders, distributors and bulk buyers across India.",
  alternates: { canonical: "/toran-collection" },
  openGraph: { title: "Artificial Flower Torans | Vinita Enterprises", description: "Traditional artificial flower torans in five sizes for wholesale and bulk buyers across India." },
};

export default function ToranCollectionPage() {
  const schema = toranProducts.map(productJsonLd);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <PageIntro eyebrow="TORAN MANUFACTURING & WHOLESALE COLLECTION" title="Artificial Flower Torans" description="Traditional artificial flower torans manufactured by Vinita Enterprises in Nagpur, Maharashtra. Explore five available sizes for wholesale traders, distributors and bulk decoration-product buyers." crumbs={[{ label: "Toran Collection" }]} />
    <section className="section-padding collection-section"><div className="container-wide"><div className="collection-topline"><p>Each design is shown with its original photograph proportions. Select a product to see its larger details.</p><span>5 SIZES · 3 TO 10 FEET</span></div><ProductGrid products={toranProducts} /></div></section>
    <OrnamentalDivider label="Traditional Rajasthani-inspired decorative divider" />
    <section className="section-padding collection-info-section"><div className="container-narrow"><SectionHeading eyebrow="ABOUT THE TORAN RANGE" title="Traditional entrance decoration for wholesale buyers." description="Our artificial flower torans are manufactured for wholesale supply to traders, distributors, festival decoration suppliers, wedding decoration wholesalers and established resellers. The range includes 3, 4, 6, 8 and 10 feet sizes." align="center" /><div className="size-list">{toranProducts.map((product) => <span key={product.id}>{product.size}</span>)}</div></div></section>
    <div className="container-wide"><WholesaleBanner /></div>
    <section className="collection-bottom-cta"><div className="container-wide"><p className="eyebrow eyebrow-light">MANUFACTURED IN NAGPUR · SUPPLIED ACROSS INDIA</p><h2>Looking for torans for your wholesale business?</h2><p>Speak directly with Vinita Enterprises about the available sizes and wholesale supply.</p><Link className="button button-gold" href="/contact-us">Business Contact Details <span aria-hidden="true">↗</span></Link></div></section>
  </>;
}
