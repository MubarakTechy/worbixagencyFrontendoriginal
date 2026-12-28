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
  construction: "/images/newc.jpg",
  roofing: "/images/roofing.jpg",
  plumbing: "/images/plumbing.jpg",
  hvac: "/images/hvac.jpg",
  electrical: "/images/electrical.jpg",
  renovation: "/images/renovation.jpg",
  landscaping: "/images/landscaping.jpg",
  "solar-man": "/images/solarman.png",
  
  "handy-man": "/images/handyman.png",
  "pest-control": "/images/pest-control.png",
  "website-design": "/images/website design.png",
   "redesign": "/images/redesign.png",
   optimization: "/images/hand.png",
   "social-media": "/images/socialmedia.png",
   digital: "/images/new4.png",
   maintenance: "/images/new2.png",
   "landing-pages": "/images/new1.png",
  "home-improvement": "/images/home-improvement.jpg",
  "lawn-care": "/images/lawn-care.jpg",
  "cleaning-services": "/images/Residentialcleaning.jpg",
  "pressure-washing": "/images/pressure-washing.jpg",
  "painting-decorating" :"/images/painting-decorating.jpg",
  "flooring": "/images/Flooring.jpg",
  "gutter-services": "/images/gutter-services.png",
  "windows-and-doors": "/images/windows-and-doors.png",
  "fence-installation": "/images/fence-installation.png",
  "garage-door-services": "/images/garage-door-services.png",
  "tree-services": "/images/tree-services.jpg",
  "appliance-repair": "/images/appliance-repair.jpg",
  "pool-services": "/images/pool.png",
  "property-maintenance": "/images/property-maintenance.jpg",
 


};


export const heroImages: string[] = [
  "/images/hero-4.jpg",
   "/images/hero-6.jpg",
  "/images/hero-1.jpg",
  "/images/hero-7.png",
   "/images/hero-5.jpg",
   "/images/hero-8.png",
    "/images/hero-3.jpg",
   "/images/hero-2.jpg",
];