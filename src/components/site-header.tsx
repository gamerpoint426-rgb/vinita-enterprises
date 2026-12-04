"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navItems = [
  ["Home", "/"],
  ["Toran Collection", "/toran-collection"],
  ["Latkan Collection", "/latkan-collection"],
  ["About Us", "/about-us"],
  ["Wholesale Enquiry", "/wholesale-enquiry"],
  ["Contact Us", "/contact-us"],
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner container-wide">
        <Link href="/" className="brand" aria-label="Vinita Enterprises home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">VE</span>
          <span className="brand-copy">
            <span className="brand-name">Vinita Enterprises</span>
            <span className="brand-subtitle">MANUFACTURERS & WHOLESALERS</span>
          </span>
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <nav id="primary-navigation" className={`primary-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={`nav-link ${active ? "is-active" : ""} ${href === "/wholesale-enquiry" ? "nav-enquiry" : ""}`}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}