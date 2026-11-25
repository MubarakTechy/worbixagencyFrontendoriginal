import type { MetadataRoute } from "next";
import { site } from "./lib/site";
import { industries } from "./content/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/industries", "/about", "/process", "/contact", "/faq", "/book-a-call", "/privacy"];
  const now = new Date();
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: now, priority: p === "" ? 1 : 0.7 })),
    ...industries.map((i) => ({ url: `${site.url}/industries/${i.slug}`, lastModified: now, priority: 0.6 })),
  ];
}
