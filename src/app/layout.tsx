import type { Metadata, Viewport } from "next";
import {Inter, Calistoga} from 'next/font/google';
import "./globals.css";
import { twMerge } from "tailwind-merge";
import { Analytics } from "@vercel/analytics/next"
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: '--font-sans' });
const calistoga = Calistoga({ subsets: ["latin"], variable: '--font-serif', weight: ['400'] });

// The share image comes from app/opengraph-image.png; Next adds it to the tags below
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Saarang",
    lastName: "Anand",
    url: "/",
    siteName,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  // Matches the page background (gray-900) for mobile browser chrome
  themeColor: "#111827",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="motion-safe:scroll-smooth">
      <body className={twMerge(inter.variable, calistoga.variable, "bg-gray-900 text-white antialiased font-sans")}>
          {children}
          <Analytics />
        </body>
    </html>
  );
}
