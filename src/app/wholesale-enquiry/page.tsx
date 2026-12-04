import type { Metadata } from "next";
import { Suspense } from "react";
import { PageIntro } from "@/components/page-intro";
import { EnquiryForm } from "@/components/enquiry-form";
import { WholesaleBanner } from "@/components/wholesale-banner";
import { CallLink, WhatsAppLink } from "@/components/contact-links";

export const metadata: Metadata = {
  title: "Wholesale Enquiry – Artificial Flower Toran & Latkan Bulk Orders",
  description: "Contact Vinita Enterprises for wholesale artificial flower toran and latkan bulk orders. Enquiries welcome from wholesalers, distributors and bulk buyers seeking 400–500+ pieces.",
  alternates: { canonical: "/wholesale-enquiry" },
};

function EnquiryContent() {
  return (
    <>
      <PageIntro eyebrow="WHOLESALE BUYER ENQUIRY" title="Connect With Vinita Enterprises for Wholesale Bulk Orders" description="Are you a wholesaler, distributor, or bulk buyer looking for artificial flower torans and latkans? Send your requirement directly to our business." crumbs={[{ label: "Wholesale Enquiry" }]} />
      <section className="enquiry-page-section"><div className="container-wide enquiry-layout"><div className="enquiry-aside"><div className="enquiry-aside-sticky"><p className="eyebrow">FOR BUSINESS BUYERS</p><h2>Let’s discuss your bulk requirement.</h2><p>Share your product category, size selection and expected order quantity. Our enquiry form is intended for established wholesale and trading businesses.</p><div className="enquiry-aside-rule" /><div className="enquiry-aside-point"><span>01</span><p><strong>Wholesale only</strong>We do not sell at retail.</p></div><div className="enquiry-aside-point"><span>02</span><p><strong>Bulk order focus</strong>Target order quantity is 400–500+ pieces.</p></div><div className="enquiry-aside-point"><span>03</span><p><strong>Direct business enquiry</strong>Connect with Vinita Enterprises, Nagpur.</p></div><div className="enquiry-direct"><p>Prefer to contact us directly?</p><CallLink compact /><WhatsAppLink compact /></div></div></div><div className="enquiry-form-column"><div className="enquiry-form-heading"><span className="eyebrow">WHOLESALE REQUIREMENT FORM</span><h2>Tell us about your business and requirement.</h2><p>Fields marked with an asterisk are required.</p></div><EnquiryForm /></div></div></section>
      <div className="container-wide"><WholesaleBanner compact /></div>
    </>
  );
}

export default function WholesaleEnquiryPage() {
  return <Suspense fallback={<div className="form-loading container-wide">Preparing wholesale enquiry form…</div>}><EnquiryContent /></Suspense>;
}