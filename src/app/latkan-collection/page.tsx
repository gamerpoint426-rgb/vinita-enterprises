import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProductGrid } from "@/components/product-grid";
import { WholesaleBanner } from "@/components/wholesale-banner";
import { SectionHeading } from "@/components/section-heading";
import { OrnamentalDivider } from "@/components/ornamental-divider";
import { latkanProducts } from "@/data/products";
import { productJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Artificial Flower Latkans – Wholesale Manufacturer in India",
  description: "Vinita Enterprises manufactures traditional artificial flower latkans in Nagpur, Maharashtra. Explore 3 feet and 5 feet sizes for wholesale traders, distributors and bulk buyers across India.",
  alternates: { canonical: "/latkan-collection" },
  openGraph: { title: "Artificial Flower Latkans | Vinita Enterprises", description: "Traditional artificial flower latkans in 3 and 5 feet sizes for wholesale and bulk buyers." },
};

export default function LatkanCollectionPage() {
  const schema = latkanProducts.map(productJsonLd);
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <PageIntro eyebrow="LATKAN MANUFACTURING & WHOLESALE COLLECTION" title="Artificial Flower Latkans" description="Traditional artificial flower latkans manufactured and supplied by Vinita Enterprises in Nagpur, Maharashtra. Explore the 3 feet and 5 feet sizes available for wholesale and bulk business requirements." crumbs={[{ label: "Latkan Collection" }]} />
    <section className="section-padding collection-section"><div className="container-wide"><div className="collection-topline"><p>Explore the latkan range by length. Select a product to view its details and original product photograph.</p><span>2 SIZES · 3 & 5 FEET</span></div><ProductGrid products={latkanProducts} /></div></section>
    <OrnamentalDivider label="Traditional latkan-inspired floral divider" />
    <section className="section-padding collection-info-section"><div className="container-narrow"><SectionHeading eyebrow="ABOUT THE LATKAN RANGE" title="Decorative hanging latkans for wholesale supply." description="Vinita Enterprises manufactures traditional decorative artificial flower latkans for wholesale traders, distributors and established decoration-product businesses. The available range includes 3 feet and 5 feet sizes." align="center" /><div className="size-list"><span>3 Feet</span><span>5 Feet</span></div></div></section>
    <div className="container-wide"><WholesaleBanner /></div>
    <section className="collection-bottom-cta"><div className="container-wide"><p className="eyebrow eyebrow-light">MANUFACTURED IN NAGPUR · SUPPLIED ACROSS INDIA</p><h2>Looking for decorative latkans for your business?</h2><p>Speak directly with Vinita Enterprises about sizes and wholesale supply.</p><a className="button button-gold" href="/contact-us">Contact Our Business <span aria-hidden="true">↗</span></a></div></section>
  </>;
}
