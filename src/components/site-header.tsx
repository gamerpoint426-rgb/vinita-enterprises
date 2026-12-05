"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  ["Home", "/"],
  ["Toran Collection", "/toran-collection"],
  ["Latkan Collection", "/latkan-collection"],
  ["About Us", "/about-us"],
  ["Contact Us", "/contact-us"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoAvailable, setLogoAvailable] = useState(true);
  return (
    <header className="site-header">
      <div className="header-topline"><span>16 YEARS OF MANUFACTURING EXPERIENCE</span><span>NAGPUR, MAHARASHTRA · WHOLESALE SUPPLY ACROSS INDIA</span></div>
      <div className="header-inner container-wide">
        <Link href="/" className="brand" aria-label="Vinita Enterprises home" onClick={() => setMenuOpen(false)}>
          <span className={`brand-mark ${logoAvailable ? "brand-mark-logo" : ""}`} aria-hidden="true">{logoAvailable ? <img src="/images/brand/vinita-logo.png" alt="" onError={() => setLogoAvailable(false)} /> : "VE"}</span>
          <span className="brand-copy"><span className="brand-name">Vinita Enterprises</span><span className="brand-subtitle">MANUFACTURERS & WHOLESALERS</span></span>
        </Link>
        <button type="button" className="mobile-menu-toggle" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}><span /><span /><span /></button>
        <nav id="primary-navigation" className={`primary-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return <Link key={href} href={href} className={`nav-link ${active ? "is-active" : ""}`} aria-current={active ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>;
          })}
        </nav>
      </div>
      <div className="header-bottom-ornament" aria-hidden="true" />
    </header>
  );
}
