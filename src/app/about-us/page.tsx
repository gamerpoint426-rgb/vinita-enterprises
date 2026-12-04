import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { SectionHeading } from "@/components/section-heading";
import { ProductPhoto } from "@/components/product-photo";
import { toranProducts, latkanProducts } from "@/data/products";
import { OrnamentalDivider } from "@/components/ornamental-divider";
import { WholesaleBanner } from "@/components/wholesale-banner";

export const metadata: Metadata = {
  title: "About Vinita Enterprises – 16 Years of Manufacturing Experience",
  description: "Learn about Vinita Enterprises, a Nagpur, Maharashtra-based manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans, with 16 years of manufacturing experience.",
  alternates: { canonical: "/about-us" },
};

export default function AboutPage() {
  return <>
    <PageIntro eyebrow="ABOUT VINITA ENTERPRISES" title="Traditional products. A wholesale manufacturing focus." description="Vinita Enterprises is a Nagpur, Maharashtra-based manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans, with 16 years of manufacturing experience." crumbs={[{ label: "About Us" }]} />
    <section className="section-padding about-story-section"><div className="container-wide about-story-grid"><div className="about-story-copy"><p className="eyebrow">OUR MANUFACTURING JOURNEY</p><h2>16 years of experience in traditional decorative manufacturing.</h2><p>Vinita Enterprises is based in Nagpur, Maharashtra, and has 16 years of manufacturing experience in traditional artificial flower torans and decorative latkans.</p><p>Our business is focused on wholesale supply. We serve wholesale traders, distributors, bulk buyers and established businesses that source decorative products for resale and supply.</p><p>Our product range is centred on two categories: artificial flower torans and decorative artificial flower latkans.</p><div className="about-fact-seal"><strong>16</strong><span>YEARS OF<br />MANUFACTURING<br />EXPERIENCE</span></div></div><div className="about-story-photo"><ProductPhoto images={toranProducts[2].images} alt={toranProducts[2].alt} /></div></div></section>
    <OrnamentalDivider label="Marwari and Rajasthani-inspired decorative divider" />
    <section className="section-padding about-pillars-section"><div className="container-wide"><SectionHeading eyebrow="THE BUSINESS AT A GLANCE" title="Clear information builds confidence." description="Wholesale buyers should be able to understand our product focus, manufacturing location and supply model before contacting us." align="center" /><div className="about-pillars-grid"><article><span>01</span><h3>Our Products</h3><p>Traditional artificial flower torans in 3, 4, 6, 8 and 10 feet sizes, and decorative artificial flower latkans in 3 and 5 feet sizes.</p></article><article><span>02</span><h3>Our Wholesale Business</h3><p>We focus on wholesale traders, distributors, bulk traders, decoration-product businesses and established resellers.</p></article><article><span>03</span><h3>Our Manufacturing Location</h3><p>Vinita Enterprises is based in Nagpur, Maharashtra, India.</p></article><article><span>04</span><h3>Our Supply Network</h3><p>Wholesale orders are supplied and shipped to buyers across India.</p></article><article><span>05</span><h3>Our Buyer Focus</h3><p>We welcome business buyers looking for larger wholesale quantities. Our target order quantity is generally 400–500 pieces or more.</p></article><article><span>06</span><h3>Our Experience</h3><p>16 years of experience manufacturing traditional artificial flower torans and decorative latkans.</p></article></div></div></section>
    <section className="section-padding about-products-section"><div className="container-wide about-products-grid"><div className="about-products-photo"><ProductPhoto images={latkanProducts[0].images} alt={latkanProducts[0].alt} /></div><div><p className="eyebrow">OUR PRODUCT RANGE</p><h2>Two traditional categories. One wholesale-focused business.</h2><p>Our catalogue brings together artificial flower torans and decorative latkans for Indian entrance, festive and home decoration. The product range is organised by category and size to help business buyers browse clearly.</p><div className="about-product-links"><Link href="/toran-collection">Explore Artificial Flower Torans <span>↗</span></Link><Link href="/latkan-collection">Explore Artificial Flower Latkans <span>↗</span></Link></div></div></div></section>
    <div className="container-wide"><WholesaleBanner /></div>
    <section className="about-bottom-cta"><div className="container-wide"><p className="eyebrow eyebrow-light">VINITA ENTERPRISES · NAGPUR</p><h2>Explore our products and wholesale manufacturing business.</h2><p>Browse the product collections or visit our contact page for direct business contact details.</p><Link className="button button-gold" href="/contact-us">View Contact Details <span aria-hidden="true">↗</span></Link></div></section>
  </>;
}
