export function WholesaleBanner({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={`wholesale-banner ${compact ? "wholesale-banner-compact" : ""}`} aria-label="Wholesale supply information">
      <span className="wholesale-banner-icon" aria-hidden="true">✿</span>
      <div>
        <strong>WHOLESALE BUSINESS ONLY</strong>
        <span>Bulk purchasing focus · Target order quantity 400–500+ pieces · No retail sales</span>
      </div>
      <span className="wholesale-banner-mark" aria-hidden="true">✦</span>
    </aside>
  );
}
