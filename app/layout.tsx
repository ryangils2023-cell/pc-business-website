import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";

import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { siteConfig } from "@/lib/site";

import "./globals.css";

const display = Orbitron({ subsets: ["latin"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Custom PCs in ${siteConfig.cityRegion}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `Custom gaming and workstation PCs in ${siteConfig.cityRegion}. Shop prebuilts or request a custom quote.`,
  openGraph: {
    title: siteConfig.name,
    description: `Custom gaming and workstation PCs in ${siteConfig.cityRegion}.`,
    images: [{ url: "/images/og-default.svg", width: 1200, height: 630 }],
    type: "website",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  image: `${siteConfig.url}/images/og-default.svg`,
  areaServed: siteConfig.cityRegion,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  priceRange: "$$",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6">{children}</main>
        <SiteFooter />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }} />
      </body>
    </html>
  );
}
