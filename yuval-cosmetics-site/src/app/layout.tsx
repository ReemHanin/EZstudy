import type { Metadata, Viewport } from "next";
import "@fontsource-variable/heebo/wght.css";
import "@fontsource/frank-ruhl-libre/400.css";
import "@fontsource/frank-ruhl-libre/500.css";
import "@fontsource/frank-ruhl-libre/700.css";
import "./globals.css";
import { siteConfig } from "@/config/site.config";
import { buildLocalBusinessJsonLd } from "@/lib/jsonld";

const { business, colors, seo } = siteConfig;

export const metadata: Metadata = {
  metadataBase: new URL(business.url),
  title: {
    default: `${business.name} | ${business.tagline}`,
    template: `%s | ${business.name}`,
  },
  description: business.description,
  keywords: seo.keywords,
  applicationName: business.name,
  authors: [{ name: business.nameHebrew }],
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    locale: business.locale,
    url: "/",
    siteName: business.name,
    title: business.name,
    description: business.description,
    images: [{ url: seo.ogImage, width: 1200, height: 630, alt: business.name }],
  },
  // גרסת הדגמה בלבד — אין אינדוקס במנועי חיפוש
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: colors.cream,
  width: "device-width",
  initialScale: 1,
};

/** משתני הצבע מקובץ ההגדרות — שינוי הצבעים מתבצע רק שם. */
function colorVariables(): string {
  const entries = Object.entries(colors).map(
    ([key, value]) => `--c-${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${value};`,
  );
  return `:root{${entries.join("")}}`;
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = buildLocalBusinessJsonLd(siteConfig);

  return (
    <html lang={business.language} dir="rtl" className="scroll-smooth">
      <head>
        <style dangerouslySetInnerHTML={{ __html: colorVariables() }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-dvh font-sans">
        {children}
      </body>
    </html>
  );
}
