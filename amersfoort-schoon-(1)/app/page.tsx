import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { HowItWorks } from "@/components/HowItWorks";
import { Quality } from "@/components/Quality";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { Footer } from "@/components/Footer";
import { StickyContact } from "@/components/StickyContact";
import { WerkgebiedLinks } from "@/components/WerkgebiedLinks";

import { features } from "@/lib/features";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: { absolute: "Zakelijk schoonmaakbedrijf Barneveld | Puurix" },
  description:
    "Zakelijke schoonmaak voor kantoren, hotels, vakantieparken, horeca en scholen in Barneveld, Amersfoort, Ede en omgeving. Vast team en offerte op maat.",
};

export default function Home() {
  return (
    <main className="relative w-full overflow-hidden">
      {features.hero && <Hero />}
      {features.services && <Services />}
      <HowItWorks />
      <Quality />
      <WerkgebiedLinks />
      {features.quoteCalculator && <QuoteCalculator />}
      {features.footer && <Footer />}
      {features.stickyContact && <StickyContact />}
    </main>
  );
}
