import { getWhatsAppHref, GENERAL_WHATSAPP_MESSAGE } from "@/config/site";

export function WhatsAppFloat() {
  const href = getWhatsAppHref(GENERAL_WHATSAPP_MESSAGE);
  if (!href) return null;
  return (
    <a className="whatsapp-float" href={href} target="_blank" rel="noopener noreferrer" aria-label="Send a wholesale enquiry on WhatsApp">
      <span aria-hidden="true">◉</span><span>WhatsApp</span>
    </a>
  );
}