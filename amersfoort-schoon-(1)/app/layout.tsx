import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { PrivacyConsent } from "@/components/PrivacyConsent";
import { company } from "@/lib/company";
import { formatCityName, getClusterCities } from "@/lib/regios";

export const metadata: Metadata = {
  metadataBase: new URL("https://puurix.nl"),
  title: {
    default: "Puurix | Zakelijk schoonmaakbedrijf Barneveld",
    template: "%s | Puurix",
  },
  description:
    "Zakelijke schoonmaak voor kantoren, hotels, recreatieparken, horeca en scholen in Barneveld en de Gelderse Vallei. Vast team en offerte op maat.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Puurix Schoonmaakbedrijf | Premium Schoonmaakdiensten",
    description:
      "Professionele schoonmaak voor bedrijven en instellingen in de Gelderse Vallei, regio Amersfoort, Drechtsteden en Noord-Brabant. Vraag vrijblijvend een offerte aan.",
    siteName: "Puurix Schoonmaakbedrijf",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: "/logo.jpg",
        width: 1200,
        height: 630,
        alt: "Puurix Schoonmaakbedrijf",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Puurix Schoonmaakbedrijf",
    description: "Professionele en betrouwbare schoonmaakdiensten op maat.",
    images: ["/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://puurix.nl/#business",
    name: company.name,
    legalName: company.legalName,
    image: "https://puurix.nl/logo.jpg",
    url: company.url,
    telephone: company.telephone,
    email: company.email,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.streetAddress,
      postalCode: company.address.postalCode,
      addressLocality: company.address.addressLocality,
      addressRegion: company.address.addressRegion,
      addressCountry: company.address.addressCountry,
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
        opens: "07:00",
        closes: "19:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Schoonmaakdiensten",
      itemListElement: [
        ["Kantoorschoonmaak", "/kantoorschoonmaak"],
        ["Glazenwassen", "/glazenwassen"],
        ["Gevelreiniging", "/gevelreiniging"],
        ["Hotel- en wisselschoonmaak", "/short-stay"],
        ["Schoonmaak zorg en praktijken", "/medische-schoonmaak"],
        ["Opleveringsschoonmaak", "/opleveringsschoonmaak"],
      ].map(([name, path]) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, url: `https://puurix.nl${path}` },
      })),
    },
    // Kerngebied: Barneveld en ongeveer 25 km rondom.
    areaServed: [
      {
        "@type": "GeoCircle",
        geoMidpoint: { "@type": "GeoCoordinates", latitude: 52.1403, longitude: 5.5847 },
        geoRadius: 25000,
      },
      ...getClusterCities("Amersfoort, Barneveld & Gelderse Vallei").map((slug) => ({
        "@type": "City",
        name: formatCityName(slug),
      })),
    ],
  };

  return (
    <html lang="nl">
      <body className="font-sans">
        <Navbar />
        {children}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />

        <PrivacyConsent />
      </body>
    </html>
  );
}