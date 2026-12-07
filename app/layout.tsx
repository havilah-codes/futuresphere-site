import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { metadataContent, site } from "@/lib/content";
import "./globals.css";
import "./motion.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: metadataContent.title,
  description: metadataContent.description,
  applicationName: site.fullName,
  // TODO: set `metadataBase` to the production domain before launch.
  openGraph: {
    title: metadataContent.title,
    description: metadataContent.description,
    siteName: site.fullName,
    type: "website",
    // TODO: add a real OG image (e.g. /og.png) once designed.
  },
  twitter: {
    card: "summary_large_image",
    title: metadataContent.title,
    description: metadataContent.description,
  },
  // Placeholder favicon (app/favicon.ico); TODO: replace with the real brand mark.
  icons: { icon: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#05181a",
};

/**
 * Tiny inline script (runs synchronously before first paint): add
 * `data-motion="ready"` to `<html>`, unless reduced motion. Only then are
 * `[data-reveal]` elements hidden for their entrance. Without JS, everything
 * stays visible. No hydration mismatch (attribute added client-side;
 * `suppressHydrationWarning` on `<html>`).
 */
const MOTION_BOOT_SCRIPT = `(function(){try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.setAttribute('data-motion','ready');}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION_BOOT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
