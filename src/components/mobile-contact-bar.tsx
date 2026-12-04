import { getCallHref, getWhatsAppHref, GENERAL_WHATSAPP_MESSAGE } from "@/config/site";

export function MobileContactBar() {
  const callHref = getCallHref();
  const waHref = getWhatsAppHref(GENERAL_WHATSAPP_MESSAGE);
  return (
    <div className="mobile-contact-bar" aria-label="Quick contact actions">
      {callHref ? <a href={callHref} className="mobile-contact-item"><span aria-hidden="true">↗</span> Call Now</a> : <span className="mobile-contact-item is-disabled" aria-disabled="true"><span aria-hidden="true">↗</span> Call Now</span>}
      {waHref ? <a href={waHref} target="_blank" rel="noopener noreferrer" className="mobile-contact-item"><span aria-hidden="true">◉</span> WhatsApp</a> : <span className="mobile-contact-item is-disabled" aria-disabled="true"><span aria-hidden="true">◉</span> WhatsApp</span>}
      {waHref ? <a href={waHref} target="_blank" rel="noopener noreferrer" className="mobile-contact-item mobile-contact-primary"><span aria-hidden="true">＋</span> Bulk Enquiry</a> : <span className="mobile-contact-item mobile-contact-primary">Bulk Enquiry</span>}
    </div>
  );
}