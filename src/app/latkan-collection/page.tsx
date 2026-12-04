import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProductGrid } from "@/components/product-grid";
import { WholesaleBanner } from "@/components/wholesale-banner";
import { SectionHeading } from "@/components/section-heading";
import { latkanProducts } from "@/data/products";
import { productJsonLd } from "@/lib/seo";
import { SITE_NAME } from "@/config/site";

export const metadata: Metadata = {
  title: "Artificial Flower Latkans – Wholesale Manufacturer in India",
  description: "Vinita Enterprises manufactures and supplies traditional artificial flower latkans in Nagpur, Maharashtra. 3 feet and 5 feet latkans for wholesale traders, distributors and bulk buyers, with wholesale orders and all-India shipping.",
  alternates: { canonical: "/latkan-collection" },
  openGraph: { title: "Artificial Flower Latkans | Vinita Enterprises", description: "Traditional decorative artificial flower latkans in 3 and 5 feet sizes for wholesale and bulk buyers." },
};

export default function LatkanCollectionPage() {
  const schema = latkanProducts.map(productJsonLd);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageIntro eyebrow="WHOLESALE LATKAN COLLECTION" title="Artificial Flower Latkans – Wholesale Manufacturer in India" description="Traditional artificial flower latkans manufactured and supplied by Vinita Enterprises in Nagpur, Maharashtra. Explore our 3 feet and 5 feet sizes for wholesale and bulk business requirements." crumbs={[{ label: "Latkan Collection" }]} />
      <section className="section-padding collection-section"><div className="container-wide"><div className="collection-topline"><p>Our latkan collection is organised by size for straightforward wholesale enquiries.</p><span>2 SIZES AVAILABLE</span></div><ProductGrid products={latkanProducts} /></div></section>
      <section className="section-padding collection-info-section"><div className="container-narrow"><SectionHeading eyebrow="WHOLESALE LATKAN SUPPLY" title="Decorative latkans for wholesale trading and bulk supply." description="Vinita Enterprises manufactures traditional decorative artificial flower latkans for wholesale traders, distributors and established decoration-product businesses. Contact us with your required size and quantity for a wholesale discussion." align="center" /><div className="size-list"><span>3 Feet</span><span>5 Feet</span></div></div></section>
      <div className="container-wide"><WholesaleBanner /></div>
      <section className="collection-bottom-cta"><div className="container-wide"><p className="eyebrow eyebrow-light">DIRECT WHOLESALE ENQUIRIES</p><h2>Planning a bulk latkan requirement?</h2><p>Tell us your product interest and expected order quantity.</p><a className="button button-gold" href="/wholesale-enquiry?product=Artificial%20Flower%20Latkan">Enquire for Latkan Wholesale <span aria-hidden="true">↗</span></a></div></section>
    </>
  );
}