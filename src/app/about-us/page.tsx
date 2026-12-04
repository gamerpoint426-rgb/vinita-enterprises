import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { SectionHeading } from "@/components/section-heading";
import { ProductPhoto } from "@/components/product-photo";
import { toranProducts, latkanProducts } from "@/data/products";
import { WholesaleBanner } from "@/components/wholesale-banner";

export const metadata: Metadata = {
  title: "About Vinita Enterprises – 16 Years of Manufacturing Experience",
  description: "Learn about Vinita Enterprises, a Nagpur, Maharashtra-based manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans, with 16 years of manufacturing experience.",
  alternates: { canonical: "/about-us" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="ABOUT VINITA ENTERPRISES" title="16 Years of Manufacturing Experience" description="A Nagpur, Maharashtra-based manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans." crumbs={[{ label: "About Us" }]} />
      <section className="section-padding about-story-section"><div className="container-wide about-story-grid"><div className="about-story-copy"><p className="eyebrow">OUR MANUFACTURING JOURNEY</p><h2>Traditional Indian decorative products, made for wholesale business.</h2><p>Vinita Enterprises is based in Nagpur, Maharashtra, and has 16 years of manufacturing experience in traditional artificial flower torans and decorative latkans.</p><p>Our business is focused on wholesale supply. We work with wholesale traders, distributors, bulk buyers and established businesses that source decorative products for resale and supply.</p><p>We keep our product range centred on two categories: artificial flower torans and decorative artificial flower latkans.</p></div><div className="about-story-photo"><ProductPhoto images={toranProducts[2].images} alt={toranProducts[2].alt} /></div></div></section>
      <section className="section-padding about-pillars-section"><div className="container-wide"><SectionHeading eyebrow="WHAT WE DO" title="A focused wholesale manufacturing business" description="Our products, operations and buyer communication are centred on the needs of bulk purchasing businesses." align="center" /><div className="about-pillars-grid"><article><span>01</span><h3>Our Products</h3><p>Traditional artificial flower torans in 3, 4, 6, 8 and 10 feet sizes, and decorative artificial flower latkans in 3 and 5 feet sizes.</p></article><article><span>02</span><h3>Our Wholesale Business</h3><p>We cater to wholesale traders, distributors, bulk traders, decoration product businesses and established resellers.</p></article><article><span>03</span><h3>Our Manufacturing Location</h3><p>Vinita Enterprises is based in Nagpur, Maharashtra, India.</p></article><article><span>04</span><h3>Our Supply Network</h3><p>Wholesale orders are supplied and shipped to buyers across India.</p></article><article><span>05</span><h3>Our Commitment to Wholesale Buyers</h3><p>We encourage clear product, size and quantity enquiries so that serious buyers can connect directly with our business.</p></article><article><span>06</span><h3>Manufacturing Experience</h3><p>16 years of experience manufacturing traditional artificial flower torans and decorative latkans.</p></article></div></div></section>
      <section className="section-padding about-products-section"><div className="container-wide about-products-grid"><div><ProductPhoto images={latkanProducts[0].images} alt={latkanProducts[0].alt} /></div><div><p className="eyebrow">OUR PRODUCT RANGE</p><h2>Two categories. A wholesale-first approach.</h2><p>Our range is designed around traditional Indian decorative products supplied to business buyers in bulk quantities.</p><div className="about-product-links"><Link href="/toran-collection">Explore Artificial Flower Torans <span>↗</span></Link><Link href="/latkan-collection">Explore Artificial Flower Latkans <span>↗</span></Link></div></div></div></section>
      <div className="container-wide"><WholesaleBanner /></div>
      <section className="about-bottom-cta"><div className="container-wide"><p className="eyebrow eyebrow-light">CONNECT WITH OUR BUSINESS</p><h2>Looking for a wholesale manufacturing partner?</h2><p>Share your bulk product requirement with Vinita Enterprises.</p><Link className="button button-gold" href="/wholesale-enquiry">Send Wholesale Enquiry <span aria-hidden="true">↗</span></Link></div></section>
    </>
  );
}