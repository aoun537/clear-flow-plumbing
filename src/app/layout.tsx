import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { businessConfig } from "@/config/business";
import { buildLocalBusinessSchema } from "@/lib/schema";
import { Navbar, QuickContact } from "@/components/shared";
import { Footer } from "@/sections";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const { seo, identity } = businessConfig;

export const metadata: Metadata = {
  // metadataBase makes every relative OG/twitter image resolve to an absolute
  // URL. Without it social previews silently break in production.
  metadataBase: new URL(seo.url),
  title: {
    default: seo.title,
    template: `%s | ${identity.name}`,
  },
  description: seo.description,
  applicationName: identity.name,
  // Each page sets its own canonical; this is the fallback for the home page.
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: seo.url,
    siteName: identity.name,
    title: seo.title,
    description: seo.description,
    images: [{ url: seo.ogImage, width: 1200, height: 630, alt: identity.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  // Emits <meta name="color-scheme" content="dark">, the second half of the
  // opt-out from Chrome's auto dark-mode inversion (the first is the
  // `color-scheme: dark` declaration in globals.css).
  colorScheme: "dark",
  themeColor: "#0B0D14",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // LocalBusiness applies site-wide. FAQPage is emitted only by /faqs, where
  // the questions are actually rendered — describing content Google can't find
  // on the page it's crawling risks losing the rich result.
  const schemas = [buildLocalBusinessSchema()];

  return (
    /*
      suppressHydrationWarning is needed on <html> as well as <body>: it only
      suppresses attribute diffs one level deep, and extensions target both.
      Dark Reader stamps `data-darkreader-proxy-injected` on <html>; ColorZilla
      and Grammarly stamp their own attributes on <body>.
    */
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        {/*
          Tells Dark Reader this site already has a dark theme, so it skips its
          own inversion. Without it the extension re-themes an already-dark
          page and the result is washed-out greyscale. This is Dark Reader's
          documented opt-out; `color-scheme: dark` alone does not stop it.
        */}
        <meta name="darkreader-lock" />
        {schemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            // Content is generated from our own config, not user input.
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      {/* See the note on <html> above. This suppresses a one-level attribute
          diff only — it does NOT hide real mismatches inside your components. */}
      {/* Chrome lives here so every route gets it without repeating itself. */}
      <body className="font-sans antialiased" suppressHydrationWarning>
        <Toaster position="top-right" richColors />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <QuickContact />
      </body>
    </html>
  );
}
