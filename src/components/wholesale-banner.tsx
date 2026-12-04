import { WhatsAppLink } from "@/components/contact-links";

export function WholesaleBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`wholesale-banner ${compact ? "wholesale-banner-compact" : ""}`}>
      <span className="wholesale-banner-icon" aria-hidden="true">✳</span>
      <div>
        <strong>WHOLESALE ONLY</strong>
        <span>Bulk orders · Target quantity 400–500+ pieces · No retail sales</span>
      </div>
      {!compact && <WhatsAppLink label="Enquire for wholesale" compact />}
    </div>
  );
}