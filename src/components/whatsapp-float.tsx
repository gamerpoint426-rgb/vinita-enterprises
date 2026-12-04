import { getWhatsAppHref } from "@/config/site";

export function WhatsAppFloat() {
  const href = getWhatsAppHref();
  if (!href) return null;
  return (
    <a className="whatsapp-float" href={href} target="_blank" rel="noopener noreferrer" aria-label="Open WhatsApp chat">
      <span aria-hidden="true">◉</span><span>WhatsApp</span>
    </a>
  );
}
