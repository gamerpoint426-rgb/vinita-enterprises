import { getCallHref, getWhatsAppHref } from "@/config/site";

type Props = { compact?: boolean };

export function CallLink({ compact = false }: Props) {
  const href = getCallHref();
  return href ? (
    <a className={`button button-outline ${compact ? "button-small" : ""}`} href={href}>
      <span aria-hidden="true">☎</span> {compact ? "Call" : "Call Our Business"}
    </a>
  ) : (
    <span className={`button button-outline is-disabled ${compact ? "button-small" : ""}`} aria-disabled="true" title="Add the calling number in src/config/site.ts before launch">
      <span aria-hidden="true">☎</span> {compact ? "Call" : "Call Our Business"}
    </span>
  );
}

export function WhatsAppLink({ compact = false, label }: Props & { label?: string }) {
  const href = getWhatsAppHref();
  const text = label || "WhatsApp";
  return href ? (
    <a className={`button button-whatsapp ${compact ? "button-small" : ""}`} href={href} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true">◉</span> {text}
    </a>
  ) : (
    <span className={`button button-whatsapp is-disabled ${compact ? "button-small" : ""}`} aria-disabled="true" title="Add the WhatsApp number in src/config/site.ts before launch">
      <span aria-hidden="true">◉</span> {text}
    </span>
  );
}
