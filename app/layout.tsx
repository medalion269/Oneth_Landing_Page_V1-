import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import Clarity from "@/components/Clarity";
import { DESCRIPTION, ORG_ID, SEARCH_TITLE, SHARE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });
// The oneth app's font, used only inside the product mockups (its two weights, DESIGN.md).
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "600"], display: "swap" });

// The share picture is app/opengraph-image.png (with its .alt.txt); Next adds og:image and twitter:image from it.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEARCH_TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: SHARE_TITLE,
    description: DESCRIPTION,
    url: "/",
    siteName: "oneth",
    locale: "en_AE",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: SHARE_TITLE, description: DESCRIPTION },
  // The name under the icon when the page is added to a home screen (iOS reads apple-mobile-web-app-title; the
  // rest read app/manifest.ts). Without it iOS shows the whole search title. `capable: false`, or Next adds
  // mobile-web-app-capable and the icon opens a bare window with no address bar; it's a website (L31).
  applicationName: "oneth",
  appleWebApp: { title: "oneth", capable: false },
};

export const viewport: Viewport = {
  themeColor: "#F8F7F4",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Structured data (schema.org) so search engines and AI answers know who oneth is and what it does. Facts already on
// the pages only: no prices, ratings, address or social profiles (docs/DECISIONS.md, L29). The product for accounting
// firms (SoftwareApplication) is described by its own page, app/accounting-firms/page.tsx (L33).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "oneth",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/apple-icon.png`, width: 180, height: 180 },
      description:
        "oneth builds and runs AI for the finance work of businesses in the UAE, with a person approving what matters. It also makes oneth for accounting firms.",
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "oneth",
      url: SITE_URL,
      inLanguage: "en",
      publisher: { "@id": ORG_ID },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
      <Clarity />
    </html>
  );
}
