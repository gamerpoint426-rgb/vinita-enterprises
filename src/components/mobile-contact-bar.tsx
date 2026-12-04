import Link from "next/link";
import { getCallHref, getWhatsAppHref } from "@/config/site";

export function MobileContactBar() {
  const callHref = getCallHref();
  const waHref = getWhatsAppHref();
  return (
    <nav className="mobile-contact-bar" aria-label="Quick links">
      {callHref ? <a href={callHref} className="mobile-contact-item"><span aria-hidden="true">☎</span> Call</a> : <span className="mobile-contact-item is-disabled" aria-disabled="true"><span aria-hidden="true">☎</span> Call</span>}
      {waHref ? <a href={waHref} target="_blank" rel="noopener noreferrer" className="mobile-contact-item"><span aria-hidden="true">◉</span> WhatsApp</a> : <span className="mobile-contact-item is-disabled" aria-disabled="true"><span aria-hidden="true">◉</span> WhatsApp</span>}
      <Link href="/toran-collection" className="mobile-contact-item mobile-contact-primary"><span aria-hidden="true">✿</span> Products</Link>
    </nav>
  );
}
