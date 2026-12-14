import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SuperGreen Plantation",
    template: "%s | SuperGreen Plantation",
  },
  description:
    "SuperGreen Plantation offers Agawood, TJC Mango, and Smart Polytunnel projects with structured agricultural investment pathways.",
  applicationName: "SuperGreen Plantation",
  alternates: {
    canonical: "/",
  },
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "SuperGreen Plantation",
    description:
      "Explore SuperGreen's managed Agawood, TJC Mango, and Smart Polytunnel development programs.",
    siteName: "SuperGreen Plantation",
  },
  twitter: {
    card: "summary_large_image",
    title: "SuperGreen Plantation",
    description:
      "Managed agricultural projects across Agawood, TJC Mango, and Smart Polytunnel development.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SuperGreen Plantation",
  url: siteUrl,
  email: "info@supergreenplantation.info",
  address: {
    "@type": "PostalAddress",
    streetAddress: "125/2 New Kandy Road",
    addressLocality: "Kaduwela",
    addressCountry: "LK",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: "+94-11-360-9356",
      email: "info@supergreenplantation.info",
    },
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SuperGreen Plantation",
  url: siteUrl,
};

// Escape "<" so JSON-LD content can never close the <script> tag (XSS hardening).
function serializeJsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-background text-foreground"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
