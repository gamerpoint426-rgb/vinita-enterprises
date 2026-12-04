import Link from "next/link";
import {
  GENERAL_WHATSAPP_MESSAGE,
  getCallHref,
  getEmailHref,
  getWhatsAppHref,
} from "@/config/site";

type Props = { compact?: boolean };

export function CallLink({ compact = false }: Props) {
  const href = getCallHref();
  return href ? (
    <a className={`button button-outline ${compact ? "button-small" : ""}`} href={href}>
      <span aria-hidden="true">↗</span> Call {compact ? "Now" : "Our Business"}
    </a>
  ) : (
    <span className={`button button-outline is-disabled ${compact ? "button-small" : ""}`} aria-disabled="true" title="Calling number will be added before launch">
      <span aria-hidden="true">↗</span> Call {compact ? "Now" : "Our Business"}
    </span>
  );
}

export function WhatsAppLink({ compact = false, message = GENERAL_WHATSAPP_MESSAGE, label }: Props & { message?: string; label?: string }) {
  const href = getWhatsAppHref(message);
  return href ? (
    <a className={`button button-whatsapp ${compact ? "button-small" : ""}`} href={href} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true">◉</span> {label || (compact ? "WhatsApp" : "WhatsApp Wholesale Enquiry")}
    </a>
  ) : (
    <span className={`button button-whatsapp is-disabled ${compact ? "button-small" : ""}`} aria-disabled="true" title="WhatsApp number will be added before launch">
      <span aria-hidden="true">◉</span> {label || (compact ? "WhatsApp" : "WhatsApp Wholesale Enquiry")}
    </span>
  );
}

export function EmailLink() {
  const href = getEmailHref();
  return href ? <a className="text-link" href={href}>Email Our Business <span aria-hidden="true">↗</span></a> : <Link className="text-link" href="/wholesale-enquiry">Use the enquiry form <span aria-hidden="true">↗</span></Link>;
}