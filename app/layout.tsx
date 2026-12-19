import type { Metadata, Viewport } from "next";
import { site } from "@/lib/site";
// الخطوط متخزنة جوه المشروع (أسرع ومش محتاجة جوجل)
import "@fontsource/cairo/arabic-700.css";
import "@fontsource/cairo/arabic-800.css";
import "@fontsource/cairo/arabic-900.css";
import "@fontsource/cairo/latin-700.css";
import "@fontsource/cairo/latin-900.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-400.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-500.css";
import "@fontsource/ibm-plex-sans-arabic/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/latin-400.css";
import "@fontsource/ibm-plex-sans-arabic/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | محامٍ ومستشار قانوني`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "محامي",
    "مستشار قانوني",
    "أحمد العربي",
    "المستشار أحمد العربي",
    "محامي أحوال شخصية",
    "محامي جنائي",
    "محامي قضايا مدنية",
    "استشارة قانونية",
    "محامي في مصر",
    "محامي قنا",
    "محامي أبوتشت",
    "محامي في أبوتشت",
    "مكتب محاماة قنا",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | محامٍ ومستشار قانوني`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | محامٍ ومستشار قانوني`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Attorney",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: `+${site.whatsapp}`,
  areaServed: ["أبوتشت", "قنا", "مصر"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "أمام البنك الزراعي",
    addressLocality: site.city,
    addressRegion: site.region,
    addressCountry: "EG",
  },
  hasMap: site.mapsUrl,
  knowsLanguage: ["ar", "en"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "جامعة حلوان — كلية الحقوق" },
  sameAs: [site.facebook, site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
