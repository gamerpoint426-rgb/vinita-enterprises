import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ProductGrid } from "@/components/product-grid";
import { WholesaleBanner } from "@/components/wholesale-banner";
import { SectionHeading } from "@/components/section-heading";
import { toranProducts } from "@/data/products";
import { productJsonLd } from "@/lib/seo";
import { SITE_NAME } from "@/config/site";

export const metadata: Metadata = {
  title: "Artificial Flower Torans – Wholesale Manufacturer in India",
  description: "Vinita Enterprises is a manufacturer and wholesale supplier of traditional artificial flower torans in Nagpur, Maharashtra. Torans in 3, 4, 6, 8 and 10 feet sizes for wholesale traders, distributors and bulk buyers across India.",
  alternates: { canonical: "/toran-collection" },
  openGraph: { title: "Artificial Flower Torans | Vinita Enterprises", description: "Traditional artificial flower torans in multiple sizes for wholesale and bulk buyers across India." },
};

export default function ToranCollectionPage() {
  const schema = toranProducts.map(productJsonLd);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageIntro eyebrow="WHOLESALE TORAN COLLECTION" title="Artificial Flower Torans – Wholesale Manufacturer in India" description="Traditional artificial flower torans manufactured by Vinita Enterprises in Nagpur, Maharashtra. Explore available sizes for wholesale traders, distributors and bulk decoration product buyers." crumbs={[{ label: "Toran Collection" }]} />
      <section className="section-padding collection-section"><div className="container-wide"><div className="collection-topline"><p>Our toran range is presented by size to help wholesale buyers share clear requirements.</p><span>5 SIZES AVAILABLE</span></div><ProductGrid products={toranProducts} /></div></section>
      <section className="section-padding collection-info-section"><div className="container-narrow"><SectionHeading eyebrow="WHOLESALE TORAN SUPPLY" title="Traditional entrance decoration, supplied for bulk business requirements." description="Our artificial flower torans are manufactured for wholesale supply to traders, distributors, festival decoration suppliers, wedding decoration wholesalers and established resellers. Discuss your required sizes and quantities directly with our business." align="center" /><div className="size-list"><span>3 Feet</span><span>4 Feet</span><span>6 Feet</span><span>8 Feet</span><span>10 Feet</span></div></div></section>
      <div className="container-wide"><WholesaleBanner /></div>
      <section className="collection-bottom-cta"><div className="container-wide"><p className="eyebrow eyebrow-light">DIRECT WHOLESALE ENQUIRIES</p><h2>Need a toran bulk supply partner?</h2><p>Share your required toran sizes and expected order quantity with {SITE_NAME}.</p><a className="button button-gold" href="/wholesale-enquiry?product=Artificial%20Flower%20Toran">Enquire for Toran Wholesale <span aria-hidden="true">↗</span></a></div></section>
    </>
  );
}