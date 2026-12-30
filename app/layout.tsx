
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

  applicationName: site.name,

  title: {
    default: "Home Service Website Design Agency | Worbix Agency",
    template: "%s | Worbix Agency",
  },

  description:
    "Worbix Agency designs modern websites for HVAC, plumbing, roofing, solar and other home service businesses. Showcase your projects, build trust and attract more customers online.",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  keywords: [
    "home service website design",
    "website design for contractors",
    "contractor website design",
    "HVAC website design",
    "plumbing website design",
    "roofing website design",
    "solar company website design",
    "construction website design",
    "electrical contractor website design",
    "home improvement website design",
    "residential service website design",
  ],

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    title: "Home Service Website Design Agency | Worbix Agency",
    description:
      "Modern websites for HVAC, plumbing, roofing, solar and other home service businesses. Showcase your work, build trust and attract more customers.",
    url: site.url,
    images: [
      {
        url: "/app/images/logo.png",
        width: 1408,
        height: 768,
        alt: "Worbix Agency - Website Design for Home Service Businesses",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Home Service Website Design Agency | Worbix Agency",
    description:
      "Modern websites for contractors and home service businesses. Showcase your work, build trust and attract more customers online.",
    images: ["/app/images/logo.png"],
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

        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}