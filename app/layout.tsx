
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Providers } from "./components/Providers";
import { site } from "./lib/site";

const bricolage = localFont({
  src: "./fonts/bricolage.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const instrument = localFont({
  src: "./fonts/instrument.woff2",
  variable: "--font-instrument",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Worbix Agency | Websites for Home Service & Construction Businesses",
    template: "%s | Worbix Agency",
  },
  description:
    "Worbix builds websites for home service and construction businesses that build trust, show off your work, and make it easy for customers to get in touch.",
  keywords: [
    "website design for contractors",
    "construction website design",
    "roofing website design",
    "plumber website design",
    "HVAC website design",
    "home service web design agency",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Worbix Agency",
    title: "Worbix Agency | Websites for Home Service & Construction Businesses",
    description:
      "Your work speaks for itself. Your website should, too. Websites that build trust and make it easy for customers to reach home service businesses.",
    images: [
      {
        url: "/brand/worbix-logo.png",
        width: 1408,
        height: 768,
        alt: "Worbix Agency logo",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#030a1d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${instrument.variable}`}>
      <body>
        <Providers>
          <a
            href="#main"
            className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-cyan px-5 py-2.5 font-display font-medium text-ink focus:translate-y-0"
          >
            Skip to content
          </a>

          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>

       <GoogleAnalytics
          gaId={process.env.NEXT_PUBLIC_GA_ID!}
          debugMode={true}
        />
      </body>
    </html>
  );
}
