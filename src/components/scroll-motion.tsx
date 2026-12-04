"use client";
import { useEffect } from "react";
export function ScrollMotion() {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("main section, .contact-details-grid article, .strength-card, .category-feature");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("scroll-in-view"); observer.unobserve(entry.target); }
    }), { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    nodes.forEach((node) => { node.classList.add("scroll-motion-target"); observer.observe(node); });
    return () => observer.disconnect();
  }, []);
  return null;
}
