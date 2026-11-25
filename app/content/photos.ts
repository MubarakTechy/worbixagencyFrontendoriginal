import type { ArtKind } from "../components/Art";

/**
 * REAL PHOTOGRAPHY SLOTS
 * ----------------------
 * Drop licensed or owned photographs into /public/images and set the path here,
 * e.g.  roofing: "/images/roofing.jpg".
 * Leave a value as null to show the matching line illustration instead.
 * Only use images you own or have a licence for; use real project photos
 * where you can.
 */



export const photos: Record<ArtKind, string | null> = {
  construction: "/images/construction.jpg",
  roofing: "/images/roofing.jpg",
  plumbing: "/images/plumbing.jpg",
  hvac: "/images/hvac.jpg",
  electrical: "/images/electrical.jpg",
  renovation: "/images/renovation.jpg",
  landscaping: "/images/landscaping.jpg",
  "home-improvement": "/images/home-improvement.jpg",
};


export const heroImages: string[] = [
  "/images/hero-4.jpg",
  "/images/hero-1.jpg",
  "/images/hero-3.jpg",
   "/images/hero-5.jpg",
   "/images/hero-2.jpg",
];