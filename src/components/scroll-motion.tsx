"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollMotion() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nodes = document.querySelectorAll<HTMLElement>("main section, .contact-details-grid article, .strength-card, .category-feature, .about-pillars-grid article");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("scroll-in-view");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    nodes.forEach((node) => {
      node.classList.remove("scroll-in-view");
      node.classList.add("scroll-motion-target");
      observer.observe(node);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
