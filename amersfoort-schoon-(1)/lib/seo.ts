import type { Metadata } from "next";

/** Langste titel (inclusief " | Puurix") die Google meestal volledig toont. */
const MAX_TITLE = 60;
/** Langste meta description die Google meestal volledig toont. */
const MAX_DESCRIPTION = 155;

/** Kiest de eerste titel die mét " | Puurix" binnen 60 tekens past, anders de laatste. */
export function fitTitle(...candidates: string[]): string {
  return candidates.find((t) => `${t} | Puurix`.length <= MAX_TITLE) ?? candidates[candidates.length - 1];
}

/** Kiest de eerste description die binnen 155 tekens past, anders de laatste. */
export function fitDescription(...candidates: string[]): string {
  return candidates.find((d) => d.length <= MAX_DESCRIPTION) ?? candidates[candidates.length - 1];
}

interface MetadataProps {
  title: string;
  description: string;
  path: string; // Bijv. "/schoonmaakbedrijf/barneveld" of "/zakelijke-tarieven"
  image?: string;
  robots?: Metadata["robots"];
}

export function constructMetadata({
  title,
  description,
  path,
  image = "/logo.jpg",
  robots,
}: MetadataProps): Metadata {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = `https://puurix.nl${cleanPath}`;

  return {
    title, // layout.tsx template plakt hier automatisch '| Puurix' achter voor de browser tab
    description,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | Puurix`,
      description,
      url,
      siteName: "Puurix Schoonmaakbedrijf",
      locale: "nl_NL",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${title} | Puurix`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Puurix`,
      description,
      images: [image],
    },
  };
}
