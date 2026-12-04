import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { BUSINESS_LOCATION, EXPERIENCE_YEARS, SITE_NAME } from "@/config/site";
import { CallLink, EmailLink, WhatsAppLink } from "@/components/contact-links";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Contact Vinita Enterprises – Wholesale Manufacturer in Nagpur",
  description: "Contact Vinita Enterprises, an artificial flower toran and latkan manufacturer and wholesaler based in Nagpur, Maharashtra. Wholesale orders and shipping available across India.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="CONTACT OUR BUSINESS" title="Contact Vinita Enterprises – Wholesale Manufacturer in Nagpur" description="Connect with our business for artificial flower toran and latkan wholesale enquiries, bulk requirements and product information." crumbs={[{ label: "Contact Us" }]} />
      <section className="section-padding contact-page-section"><div className="container-wide"><div className="contact-intro-row"><SectionHeading eyebrow="BUSINESS INFORMATION" title="Speak with our wholesale team" description="For wholesale product and bulk order enquiries, contact Vinita Enterprises using the details configured for this website." /><div className="contact-action-stack"><CallLink /><WhatsAppLink /><Link className="button button-primary" href="/wholesale-enquiry">Send Wholesale Enquiry <span aria-hidden="true">↗</span></Link><EmailLink /></div></div><div className="contact-details-grid"><article><span className="contact-detail-index">01</span><p className="eyebrow">BUSINESS NAME</p><h3>{SITE_NAME}</h3><p>Artificial Flower Toran and Latkan Manufacturer & Wholesaler</p></article><article><span className="contact-detail-index">02</span><p className="eyebrow">LOCATION</p><h3>{BUSINESS_LOCATION}</h3><p>Manufactured in Nagpur, Maharashtra, India.</p></article><article><span className="contact-detail-index">03</span><p className="eyebrow">EXPERIENCE</p><h3>{EXPERIENCE_YEARS} Years</h3><p>Manufacturing experience in traditional artificial flower torans and decorative latkans.</p></article><article><span className="contact-detail-index">04</span><p className="eyebrow">SUPPLY</p><h3>Across India</h3><p>Wholesale orders shipped to buyers across India.</p></article></div></div></section>
      <section className="contact-location-section"><div className="container-wide contact-location-layout"><div><p className="eyebrow">MANUFACTURING LOCATION</p><h2>Nagpur, Maharashtra, India.</h2><p>Vinita Enterprises manufactures traditional artificial flower torans and decorative latkans in Nagpur. Wholesale supply and shipping are available across India.</p><Link className="text-link" href="/about-us">About our business <span aria-hidden="true">↗</span></Link></div><div className="location-card"><span className="location-card-mark" aria-hidden="true">✳</span><strong>NAGPUR</strong><span>MAHARASHTRA · INDIA</span><small>Manufacturing location</small></div></div></section>
      <section className="contact-bottom-cta"><div className="container-wide"><p className="eyebrow eyebrow-light">WHOLESALE AND BULK ORDERS ONLY</p><h2>Have a requirement of 400–500+ pieces?</h2><p>Send your product details and expected order quantity through our wholesale enquiry form.</p><Link className="button button-gold" href="/wholesale-enquiry">Start a Wholesale Enquiry <span aria-hidden="true">↗</span></Link></div></section>
    </>
  );
}