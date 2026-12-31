
import type { MetadataRoute } from "next";
import { site } from "./lib/site";
import { industries } from "./content/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/services",
    "/industries",
    "/about",
    "/process",
    "/contact",
    "/faq",
    "/book-a-call",
    "/privacy",
    "/project"
  ];

  return [
    ...pages.map((page) => ({
      url: `${site.url}${page}`,
    })),

    ...industries.map((industry) => ({
      url: `${site.url}/industries/${industry.slug}`,
    })),
  ];
}
