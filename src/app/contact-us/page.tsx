import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { BUSINESS_LOCATION, EXPERIENCE_YEARS, SITE_NAME, OWNER_NAME } from "@/config/site";
import { CallLink, WhatsAppLink } from "@/components/contact-links";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Contact Vinita Enterprises – Manufacturer in Nagpur",
  description: "Contact Vinita Enterprises, an artificial flower toran and latkan manufacturer and wholesaler based in Nagpur, Maharashtra. Wholesale supply and shipping available across India.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactPage() {
  return <>
    <PageIntro eyebrow="CONTACT VINITA ENTERPRISES" title="Connect directly with our business." description="Connect with Vinita Enterprises for business information about our traditional artificial flower torans and latkans. Call or open a normal WhatsApp chat—no message is pre-filled." crumbs={[{ label: "Contact Us" }]} />
    <section className="section-padding contact-page-section"><div className="container-wide"><div className="contact-intro-row"><SectionHeading eyebrow="DIRECT BUSINESS CONTACT" title="Connect with our business." description="We are a manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans, based in Nagpur, Maharashtra." /><div className="contact-action-stack"><CallLink /><WhatsAppLink label="Open WhatsApp" /></div></div><div className="contact-owner-strip"><div><span>OWNER · VINITA ENTERPRISES</span><strong>{OWNER_NAME}</strong><span>Direct business contact · Nagpur, Maharashtra</span></div><div className="contact-owner-seal" aria-hidden="true">VE</div></div><div className="contact-details-grid"><article><span className="contact-detail-index">01</span><p className="eyebrow">BUSINESS NAME</p><h3>{SITE_NAME}</h3><p>Artificial Flower Toran and Latkan Manufacturer & Wholesaler</p></article><article><span className="contact-detail-index">02</span><p className="eyebrow">LOCATION</p><h3>{BUSINESS_LOCATION}</h3><p>Manufacturing location in Nagpur, Maharashtra, India.</p></article><article><span className="contact-detail-index">03</span><p className="eyebrow">EXPERIENCE</p><h3>{EXPERIENCE_YEARS} Years</h3><p>Manufacturing experience in traditional artificial flower torans and decorative latkans.</p></article><article><span className="contact-detail-index">04</span><p className="eyebrow">SUPPLY</p><h3>Across India</h3><p>Wholesale orders shipped to buyers across India.</p></article></div></div></section>
    <section className="section-padding contact-location-section"><div className="container-wide contact-location-layout"><div><p className="eyebrow">MANUFACTURING LOCATION</p><h2>Nagpur, Maharashtra, India.</h2><p>Vinita Enterprises manufactures traditional artificial flower torans and decorative latkans in Nagpur. Wholesale supply and shipping are available across India.</p><Link className="text-link" href="/about-us">About our manufacturing business <span aria-hidden="true">↗</span></Link></div><div className="location-card"><span className="location-card-mark" aria-hidden="true">✿</span><strong>NAGPUR</strong><span>MAHARASHTRA · INDIA</span><small>Manufacturing location</small><div className="location-card-pattern" aria-hidden="true">✧ ❧ ✧</div></div></div></section>
    <section className="contact-bottom-cta"><div className="container-wide"><p className="eyebrow eyebrow-light">WHOLESALE & BULK BUSINESS ONLY</p><h2>Looking for a manufacturer for your wholesale business?</h2><p>Our target order quantity is generally 400–500 pieces or more. Contact our business directly for product and supply discussions.</p><div className="final-cta-actions"><CallLink /><WhatsAppLink label="Open WhatsApp" /></div></div></section>
  </>;
}
