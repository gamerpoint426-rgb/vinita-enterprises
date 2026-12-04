export function OrnamentalDivider({ label = "Traditional Rajasthani-inspired decorative divider" }: { label?: string }) {
  return <div className="ornamental-divider" aria-label={label}><span className="ornamental-divider-side" aria-hidden="true">✧ ❧ ✧</span><span className="ornamental-divider-center" aria-hidden="true">❀</span><span className="ornamental-divider-side" aria-hidden="true">✧ ❧ ✧</span></div>;
}
