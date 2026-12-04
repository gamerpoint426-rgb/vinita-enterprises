import Link from "next/link";
import type { Metadata } from "next";
import { toranProducts, latkanProducts } from "@/data/products";
import { ProductPhoto } from "@/components/product-photo";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";
import { WholesaleBanner } from "@/components/wholesale-banner";
import { OrnamentalDivider } from "@/components/ornamental-divider";
import { CallLink, WhatsAppLink } from "@/components/contact-links";
import { SITE_NAME } from "@/config/site";

export const metadata: Metadata = {
  title: "Artificial Flower Toran & Latkan Manufacturer in Nagpur",
  description: "Vinita Enterprises is a Nagpur-based artificial flower toran and latkan manufacturer with 16 years of experience. Wholesale and bulk supply across India for 400–500+ piece orders.",
  alternates: { canonical: "/" },
};

const strengths = [
  ["16 Years of Experience", "Manufacturing experience in traditional artificial flower torans and decorative latkans."],
  ["Manufacturer & Wholesaler", "A business focused on wholesale and bulk supply, not retail orders."],
  ["Traditional Product Range", "Artificial flower torans and decorative latkans for Indian festive and entrance décor."],
  ["Bulk Order Focus", "Aimed at wholesale traders, distributors and established business buyers."],
  ["Nagpur, Maharashtra", "A clearly identified manufacturing base in Nagpur, India."],
  ["Supply Across India", "Wholesale orders shipped to buyers across India."],
];

export default function HomePage() {
  return <>
    <section className="home-hero">
      <div className="home-hero-bg" aria-hidden="true" />
      <div className="container-wide hero-layout">
        <div className="hero-copy">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> INDIAN TRADITION · WHOLESALE MANUFACTURING</p>
          <h1>Traditional Artificial Flower <em>Toran & Latkan</em> Manufacturer</h1>
          <p className="hero-subtitle">16 Years of Manufacturing Experience <span>·</span> Wholesale & Bulk Supply <span>·</span> Nagpur, Maharashtra</p>
          <p className="hero-description">Vinita Enterprises manufactures traditional Indian artificial flower torans and decorative latkans for wholesale traders, distributors and bulk buyers. Our wholesale products are supplied and shipped across India.</p>
          <div className="hero-actions"><Link className="button button-gold" href="/toran-collection">Explore Product Collections <span aria-hidden="true">↗</span></Link><Link className="button button-hero-outline" href="/contact-us">Contact Our Business</Link></div>
          <div className="hero-trust-row"><span>16 YEARS EXPERIENCE</span><i /><span>WHOLESALE ONLY</span><i /><span>MADE IN NAGPUR</span></div>
        </div>
        <div className="hero-visual" aria-label="Original product photo examples">
          <div className="hero-photo hero-photo-main"><ProductPhoto images={toranProducts[0].images} alt={toranProducts[0].alt} /></div>
          <div className="hero-photo hero-photo-secondary"><ProductPhoto images={latkanProducts[0].images} alt={latkanProducts[0].alt} /></div>
          <div className="hero-experience-stamp"><strong>16</strong><span>YEARS OF<br />EXPERIENCE</span></div>
          <div className="hero-location-tag"><span aria-hidden="true">✿</span> Nagpur, India</div>
          <div className="hero-hanging-ornament" aria-hidden="true">✧<i />✿<i />◈</div>
        </div>
      </div>
    </section>

    <section className="trust-ribbon"><div className="container-wide trust-ribbon-inner"><div><strong>16 YEARS</strong><span>MANUFACTURING EXPERIENCE</span></div><div><strong>NAGPUR</strong><span>MAHARASHTRA, INDIA</span></div><div><strong>2 CATEGORIES</strong><span>TORANS & LATKANS</span></div><div><strong>ALL INDIA</strong><span>WHOLESALE SUPPLY</span></div></div></section>
    <div className="container-wide"><WholesaleBanner /></div>

    <section className="section-padding section-category"><div className="container-wide">
      <SectionHeading eyebrow="OUR PRODUCT CATEGORIES" title="Traditional details for the Indian home and celebration." description="Explore our two core categories of artificial flower decoration products, made for wholesale traders, distributors and bulk decoration businesses." />
      <div className="category-grid">
        <Link href="/toran-collection" className="category-feature category-toran"><div className="category-photo"><ProductPhoto images={toranProducts[2].images} alt={toranProducts[2].alt} /></div><div className="category-feature-copy"><span className="eyebrow">01 / TORAN COLLECTION</span><h3>Artificial Flower Torans</h3><p>Traditional entrance and festive decoration in sizes from 3 to 10 feet.</p><span className="category-link">Explore Toran Collection <b aria-hidden="true">↗</b></span></div></Link>
        <Link href="/latkan-collection" className="category-feature category-latkan"><div className="category-photo"><ProductPhoto images={latkanProducts[1].images} alt={latkanProducts[1].alt} /></div><div className="category-feature-copy"><span className="eyebrow">02 / LATKAN COLLECTION</span><h3>Decorative Flower Latkans</h3><p>Traditional hanging decorations offered in 3 and 5 feet sizes.</p><span className="category-link">Explore Latkan Collection <b aria-hidden="true">↗</b></span></div></Link>
      </div>
    </div></section>

    <OrnamentalDivider label="Traditional toran-inspired floral divider" />

    <section className="section-padding section-strengths"><div className="container-wide strengths-layout">
      <div className="strengths-intro"><p className="eyebrow">WHY VINITA ENTERPRISES</p><h2>A clear, focused manufacturing business.</h2><p>Trust starts with knowing who makes the products, where the business is based, what it specialises in and how it serves wholesale buyers.</p><Link className="text-link" href="/about-us">Read about our business <span aria-hidden="true">↗</span></Link></div>
      <div className="strengths-grid">{strengths.map(([title, description], index) => <article className="strength-card" key={title}><span className="strength-index">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
    </div></section>

    <section className="section-padding section-products"><div className="container-wide"><div className="section-heading-row"><SectionHeading eyebrow="TORAN COLLECTION" title="Toran sizes for wholesale supply" description="Browse the available lengths in our traditional artificial flower toran range." /><Link href="/toran-collection" className="text-link section-heading-link">All toran sizes <span aria-hidden="true">↗</span></Link></div><ProductGrid products={toranProducts} /></div></section>
    <section className="section-padding section-latkan-preview"><div className="container-wide"><div className="section-heading-row"><SectionHeading eyebrow="LATKAN COLLECTION" title="Traditional decorative latkans" description="A focused range of 3 feet and 5 feet decorative artificial flower latkans." /><Link href="/latkan-collection" className="text-link section-heading-link">All latkan sizes <span aria-hidden="true">↗</span></Link></div><ProductGrid products={latkanProducts} /></div></section>

    <section className="wholesale-feature-section"><div className="container-wide wholesale-feature-layout"><div><p className="eyebrow eyebrow-light">FOR WHOLESALE TRADERS & DISTRIBUTORS</p><h2>A wholesale-first approach, not retail sales.</h2><p>Vinita Enterprises focuses on business buyers who source traditional artificial flower torans and latkans in large quantities. Our target order quantity is generally 400–500 pieces or more.</p><Link className="button button-gold" href="/contact-us">Speak With Our Business <span aria-hidden="true">↗</span></Link></div><div className="wholesale-feature-note"><span className="note-ornament" aria-hidden="true">✿</span><strong>400–500+</strong><span>PIECES · TARGET ORDER QUANTITY</span><small>Wholesale and bulk orders only</small><div className="note-tassels" aria-hidden="true">✧　✧　✧</div></div></div></section>

    <section className="section-padding section-about-preview"><div className="container-wide about-preview-layout"><div className="about-preview-image"><ProductPhoto images={toranProducts[1].images} alt={toranProducts[1].alt} /></div><div className="about-preview-copy"><p className="eyebrow">ABOUT {SITE_NAME.toUpperCase()}</p><h2>16 years of traditional decorative manufacturing in Nagpur.</h2><p>Vinita Enterprises is a Nagpur, Maharashtra-based manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans.</p><p>We work with wholesale traders, distributors, bulk buyers and established decoration-product businesses across India.</p><Link className="text-link" href="/about-us">Discover our manufacturing business <span aria-hidden="true">↗</span></Link></div></div></section>

    <section className="supply-strip"><div className="container-wide supply-strip-inner"><span className="supply-icon" aria-hidden="true">✿</span><div><p className="eyebrow">NAGPUR, MAHARASHTRA</p><h2>Wholesale supply across India.</h2><p>Manufactured in Nagpur, Maharashtra, India. Wholesale orders are shipped to buyers across the country.</p></div><Link className="button button-outline" href="/contact-us">Contact Details <span aria-hidden="true">↗</span></Link></div></section>
    <section className="final-cta-section"><div className="container-wide final-cta-inner"><p className="eyebrow eyebrow-light">CONNECT WITH VINITA ENTERPRISES</p><h2>Looking for a wholesale manufacturing partner?</h2><p>Discuss your product range and bulk supply requirements directly with our business.</p><div className="final-cta-actions"><CallLink /><WhatsAppLink /><Link className="button button-gold" href="/contact-us">Contact Us</Link></div></div></section>
  </>;
}
