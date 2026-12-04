import Link from "next/link";
import { Metadata } from "next";
import { toranProducts, latkanProducts } from "@/data/products";
import { ProductPhoto } from "@/components/product-photo";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";
import { WholesaleBanner } from "@/components/wholesale-banner";
import { CallLink, WhatsAppLink } from "@/components/contact-links";
import { SITE_NAME } from "@/config/site";

export const metadata: Metadata = {
  title: "Artificial Flower Toran & Latkan Manufacturer in Nagpur",
  description: "Vinita Enterprises is a Nagpur-based artificial flower toran and latkan manufacturer with 16 years of experience. Wholesale and bulk supply across India for 400–500+ piece orders.",
  alternates: { canonical: "/" },
};

const strengths = [
  ["16 Years", "Manufacturing experience in traditional decorative products"],
  ["Direct Manufacturer", "Wholesale enquiries connect directly with Vinita Enterprises"],
  ["Traditional Range", "Artificial flower torans and decorative latkans"],
  ["Bulk Focus", "Built around wholesale traders, distributors and large buyers"],
  ["Nagpur, Maharashtra", "Manufacturing location in central India"],
  ["Across India", "Wholesale orders shipped to buyers across the country"],
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-pattern" aria-hidden="true" />
        <div className="container-wide hero-layout">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> TRADITIONAL INDIAN DECORATIVE MANUFACTURING</p>
            <h1>Traditional Artificial Flower <em>Toran & Latkan</em> Manufacturer</h1>
            <p className="hero-subtitle">16 Years of Manufacturing Experience <span>·</span> Wholesale & Bulk Supply <span>·</span> Nagpur, Maharashtra</p>
            <p className="hero-description">Vinita Enterprises manufactures traditional Indian artificial flower torans and decorative latkans for wholesale traders, distributors, and bulk buyers. We supply wholesale decoration products and ship orders across India.</p>
            <div className="hero-actions">
              <Link className="button button-gold" href="/wholesale-enquiry">Enquire for Wholesale Orders <span aria-hidden="true">↗</span></Link>
              <Link className="button button-hero-outline" href="/toran-collection">Explore Our Products</Link>
            </div>
            <div className="hero-trust-row"><span>16 YEARS EXPERIENCE</span><i /> <span>WHOLESALE ONLY</span><i /> <span>ALL-INDIA SUPPLY</span></div>
          </div>
          <div className="hero-visual" aria-label="Examples of the product categories offered by Vinita Enterprises">
            <div className="hero-photo hero-photo-main"><ProductPhoto images={toranProducts[0].images} alt={toranProducts[0].alt} className="hero-photo-fill" /></div>
            <div className="hero-photo hero-photo-secondary"><ProductPhoto images={latkanProducts[0].images} alt={latkanProducts[0].alt} className="hero-photo-fill" /></div>
            <div className="hero-experience-stamp"><strong>16</strong><span>YEARS OF<br />EXPERIENCE</span></div>
            <div className="hero-location-tag"><span aria-hidden="true">✳</span> Nagpur, India</div>
          </div>
        </div>
      </section>

      <div className="container-wide"><WholesaleBanner /></div>

      <section className="section-padding section-category">
        <div className="container-wide">
          <SectionHeading eyebrow="OUR PRODUCT CATEGORIES" title="Traditional Details. Wholesale Focus." description="Explore our two core product categories, manufactured for wholesale traders, distributors and bulk decoration businesses." />
          <div className="category-grid">
            <Link href="/toran-collection" className="category-feature category-toran">
              <div className="category-photo"><ProductPhoto images={toranProducts[2].images} alt={toranProducts[2].alt} /></div>
              <div className="category-feature-copy"><span className="eyebrow">01 / TORAN COLLECTION</span><h3>Artificial Flower Torans</h3><p>Traditional entrance and festive decoration in multiple sizes from 3 to 10 feet.</p><span className="category-link">View Toran Collection <b aria-hidden="true">↗</b></span></div>
            </Link>
            <Link href="/latkan-collection" className="category-feature category-latkan">
              <div className="category-photo"><ProductPhoto images={latkanProducts[1].images} alt={latkanProducts[1].alt} /></div>
              <div className="category-feature-copy"><span className="eyebrow">02 / LATKAN COLLECTION</span><h3>Decorative Flower Latkans</h3><p>Traditional hanging decorative latkans offered in 3 and 5 feet sizes.</p><span className="category-link">View Latkan Collection <b aria-hidden="true">↗</b></span></div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding section-strengths">
        <div className="container-wide strengths-layout">
          <div className="strengths-intro">
            <p className="eyebrow">WHY VINITA ENTERPRISES</p>
            <h2>A manufacturing partner for serious wholesale buyers.</h2>
            <p>We focus on traditional artificial flower torans and latkans, with a business model built around wholesale requirements and bulk orders.</p>
            <Link className="text-link" href="/about-us">Know more about our business <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="strengths-grid">
            {strengths.map(([title, description], index) => <article className="strength-card" key={title}><span className="strength-index">0{index + 1}</span><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </section>

      <section className="section-padding section-products">
        <div className="container-wide">
          <div className="section-heading-row"><SectionHeading eyebrow="TORAN COLLECTION" title="Choose a Toran Size" description="Multiple sizes for wholesale buyers and bulk decoration product businesses." /><Link href="/toran-collection" className="text-link section-heading-link">View all torans <span aria-hidden="true">↗</span></Link></div>
          <ProductGrid products={toranProducts} />
        </div>
      </section>

      <section className="section-padding section-latkan-preview">
        <div className="container-wide">
          <div className="section-heading-row"><SectionHeading eyebrow="LATKAN COLLECTION" title="Decorative Latkans for Wholesale" description="A focused range of 3 feet and 5 feet traditional decorative latkans." /><Link href="/latkan-collection" className="text-link section-heading-link">View all latkans <span aria-hidden="true">↗</span></Link></div>
          <ProductGrid products={latkanProducts} />
        </div>
      </section>

      <section className="wholesale-feature-section">
        <div className="container-wide wholesale-feature-layout">
          <div><p className="eyebrow eyebrow-light">FOR WHOLESALE TRADERS & DISTRIBUTORS</p><h2>Looking for a Reliable Wholesale Manufacturer?</h2><p>Connect directly with Vinita Enterprises for wholesale artificial flower toran and latkan enquiries. We specialise in large bulk orders for wholesale traders, distributors, and established businesses.</p><Link className="button button-gold" href="/wholesale-enquiry">Send Wholesale Enquiry <span aria-hidden="true">↗</span></Link></div>
          <div className="wholesale-feature-note"><span className="note-ornament" aria-hidden="true">✳</span><strong>400–500+</strong><span>PIECES / TARGET ORDER QUANTITY</span><small>Wholesale and bulk orders only</small></div>
        </div>
      </section>

      <section className="section-padding section-about-preview">
        <div className="container-wide about-preview-layout">
          <div className="about-preview-image"><ProductPhoto images={toranProducts[1].images} alt={toranProducts[1].alt} /></div>
          <div className="about-preview-copy"><p className="eyebrow">ABOUT {SITE_NAME.toUpperCase()}</p><h2>16 years of traditional decorative manufacturing.</h2><p>Based in Nagpur, Maharashtra, Vinita Enterprises manufactures and supplies traditional artificial flower torans and decorative latkans. Our work is focused on wholesale traders, distributors and bulk buyers across India.</p><p>We welcome business enquiries from established trading and decoration-product businesses looking for a wholesale supply partner.</p><Link className="text-link" href="/about-us">Discover our business <span aria-hidden="true">↗</span></Link></div>
        </div>
      </section>

      <section className="supply-strip"><div className="container-wide supply-strip-inner"><span className="supply-icon" aria-hidden="true">✳</span><div><p className="eyebrow">NAGPUR, MAHARASHTRA</p><h2>Wholesale supply across India.</h2><p>Manufactured in Nagpur, Maharashtra, India. Wholesale orders shipped to buyers across the country.</p></div><Link className="button button-outline" href="/contact-us">Contact Our Business <span aria-hidden="true">↗</span></Link></div></section>

      <section className="final-cta-section"><div className="container-wide final-cta-inner"><p className="eyebrow eyebrow-light">START A WHOLESALE CONVERSATION</p><h2>Planning Your Next Bulk Purchase?</h2><p>Share your product and quantity requirements with Vinita Enterprises.</p><div className="final-cta-actions"><CallLink /><WhatsAppLink /><Link className="button button-gold" href="/wholesale-enquiry">Submit Wholesale Enquiry <span aria-hidden="true">↗</span></Link></div></div></section>
    </>
  );
}