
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
    default: "Worbix Agency | Web Design for Contractors & Home Service Businesses",
    template: "%s | Worbix Agency",
  },

  description:
    "Worbix Agency creates professional websites for contractors and home service businesses, helping them showcase their work, build trust and generate more enquiries.",

  keywords: [
    "web design for contractors",
    "contractor website design",
    "construction website design",
    "roofing website design",
    "plumbing website design",
    "HVAC website design",
    "solar company website design",
    "home service web design",
  ],

  openGraph: {
    type: "website",
    siteName: "Worbix Agency",
    title: "Worbix Agency | Web Design for Contractors & Home Service Businesses",
    description:
      "Professional websites for construction and home service businesses. Showcase your work, build trust and attract more customers.",
    images: [
      {
        url: "/brand/worbix-logo.png",
        width: 1408,
        height: 768,
        alt: "Worbix Agency",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
  },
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
