import Link from "next/link";
import { BUSINESS_LOCATION, SITE_NAME } from "@/config/site";
import { CallLink, WhatsAppLink } from "@/components/contact-links";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-ornament" aria-hidden="true" />
      <div className="container-wide footer-main">
        <div className="footer-brand-block">
          <Link href="/" className="brand brand-footer">
            <span className="brand-mark" aria-hidden="true">VE</span>
            <span className="brand-copy"><span className="brand-name">{SITE_NAME}</span><span className="brand-subtitle">TRADITIONAL DECORATIVE MANUFACTURING</span></span>
          </Link>
          <p>Manufacturer and wholesale supplier of traditional artificial flower torans and decorative latkans.</p>
          <p className="footer-location">{BUSINESS_LOCATION}<br />Wholesale supply and shipping across India.</p>
        </div>
        <div className="footer-column"><h2>Product Collections</h2><Link href="/toran-collection">Artificial Flower Torans</Link><Link href="/latkan-collection">Artificial Flower Latkans</Link><Link href="/about-us">About Vinita Enterprises</Link></div>
        <div className="footer-column"><h2>Business Information</h2><span>16 years of manufacturing experience</span><span>Wholesale and bulk orders only</span><span>Target order quantity: 400–500+ pieces</span><span>Based in Nagpur, Maharashtra</span></div>
        <div className="footer-column footer-contact-column"><h2>Contact</h2><CallLink compact /><WhatsAppLink compact /></div>
      </div>
      <div className="footer-bottom"><div className="container-wide footer-bottom-inner"><span>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</span><span>Manufactured in Nagpur, Maharashtra, India.</span></div></div>
    </footer>
  );
}
