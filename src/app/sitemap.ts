import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/toran-collection", "/latkan-collection", "/about-us", "/wholesale-enquiry", "/contact-us"];
  return routes.map((route) => ({
    url: new URL(route, SITE_URL).toString(),
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.includes("collection") ? 0.9 : 0.7,
  }));
}