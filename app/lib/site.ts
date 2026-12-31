// Central place for business info, booking, and API configuration.
// Update values here (or via environment variables) instead of editing components.

const RAW_BOOKING = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";

export const site = {
  name: "Worbix Agency",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://worbixagency.com.ng").replace(/\/$/, ""),
  email: "worbixagency@gmail.com",
  locationLabel: "Working with clients remotely",
  social: {
    github: "https://github.com/MubarakTechy",
    // Add real profile URLs when they exist; null hides the link.
    linkedin: null as string | null,
    instagram: null as string | null,
    twitter: null as string | null,
  },
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000",
};

/**
 * Booking link (Calendly, Cal.com, etc.).
 * Set NEXT_PUBLIC_BOOKING_URL in .env.local / your host's environment.
 * Until a real https URL is set, /book-a-call shows an honest
 * "calendar not connected yet" state with an email fallback.
 */

export const booking = {
  url: RAW_BOOKING,
  isConfigured: /^https:\/\//.test(RAW_BOOKING) && !RAW_BOOKING.includes("YOUR_BOOKING_LINK_HERE"),
  // Every "book a call" CTA across the site points here.
  page: "/book-a-call",
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "About", href: "/about" },
  { label: "project", href: "/project" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
