import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import SearchModal from "@/components/search/SearchModal";
import QuickViewModal from "@/components/product/QuickViewModal";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { BUSINESS_INFO } from "@/data/business";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.siteUrl),
  title: {
    default: "Cake Connection | Luxury 3D Bakery, Fresh Cakes & Flowers in Vadodara",
    template: "%s | Cake Connection Vadodara",
  },
  description:
    "Order freshly baked 100% eggless cakes, custom celebration cakes, fresh flowers, and luxury gift combos in Vadodara. Same-day & 60–90 minute express delivery.",
  keywords: [
    "online cake delivery in vadodara",
    "eggless live cake bakery vadodara",
    "same day cake and flower delivery vadodara",
    "custom birthday cakes manjalpur",
    "midnight cake delivery vadodara",
    "cake connection vadodara",
  ],
  openGraph: {
    title: "Cake Connection | Freshly Baked Cakes, Flowers & Gift Combos",
    description:
      "Every celebration deserves something sweet. Freshly crafted 100% eggless cakes, bouquets, and thoughtful gifts delivered across Vadodara.",
    url: BUSINESS_INFO.siteUrl,
    siteName: BUSINESS_INFO.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.cakeconnection.in/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Cake Connection — Luxury Eggless Bakery in Vadodara",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cake Connection | Fresh Cakes & Flowers in Vadodara",
    description:
      "100% Eggless freshly baked cakes, bouquets & gift combos with express delivery in Vadodara.",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": ["Bakery", "Store", "LocalBusiness"],
  name: BUSINESS_INFO.legalName,
  url: BUSINESS_INFO.siteUrl,
  telephone: "+917203824012",
  email: BUSINESS_INFO.email,
  foundingDate: "2013",
  founder: {
    "@type": "Person",
    name: BUSINESS_INFO.founder,
    jobTitle: "Head Chef",
  },
  priceRange: "₹₹",
  currenciesAccepted: "INR",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "GF9 RutuPlatina Complex, Besides Duliram Pendawala, Eva Mall Rd, Manjalpur",
    addressLocality: "Vadodara",
    addressRegion: "Gujarat",
    postalCode: "390011",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "23:59",
    },
  ],
  sameAs: [
    BUSINESS_INFO.instagramUrl,
    BUSINESS_INFO.facebookUrl,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${plusJakarta.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground selection:bg-pastel-pink selection:text-chocolate">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <SmoothScrollProvider>
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchModal />
          <QuickViewModal />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
