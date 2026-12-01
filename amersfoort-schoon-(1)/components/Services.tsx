import { Activity, AppWindow, ArrowRight, Building, Building2, Coffee, Sparkles, Tent, Briefcase } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Kantoren",
    description: "Dagelijks of wekelijks onderhoud van werkplekken, sanitair en vergaderruimtes.",
    icon: Briefcase,
    href: "/kantoorschoonmaak",
  },
  {
    title: "Hotels & B&B's",
    description: "Kamers, lobby, ontbijtruimte en sanitair, afgestemd op check-out en check-in.",
    icon: Coffee,
    href: "/short-stay#hotels",
  },
  {
    title: "Glazenwassen",
    description: "Ramen, glazen entrees en etalages van kantoren, winkels en bedrijfspanden, op een vaste frequentie.",
    icon: AppWindow,
    href: "/glazenwassen",
  },
  {
    title: "Gevelreiniging",
    description: "Groene aanslag en vuil van uw gevel, na een inspectie op locatie en met een aanpak die bij het materiaal past.",
    icon: Building,
    href: "/gevelreiniging",
  },
  {
    title: "Zorg & praktijken",
    description: "Nauwkeurige en discrete schoonmaak met aandacht voor hygiëne en protocol.",
    icon: Activity,
    href: "/medische-schoonmaak",
  },
  {
    title: "Oplevering",
    description: "Bouw- en opleveringsschoonmaak voor een nette, sleutelklaar opgeleverde ruimte.",
    icon: Sparkles,
    href: "/opleveringsschoonmaak",
  },
  {
    title: "Vakantieparken & wisselschoonmaak",
    description: "Wisselschoonmaak van bungalows en groepsaccommodaties op uw wisseldagen.",
    icon: Tent,
    href: "/short-stay#vakantieparken",
  },
  {
    title: "Horeca & scholen",
    description: "Zaal, sanitair en lokalen buiten openingstijd of lestijd schoongemaakt.",
    icon: Building2,
    href: "/kennisbank/horeca-en-scholen-schoonmaak",
  },
];

/** intro: optionele zin onder de kop (bijv. alleen op de homepage). */
export const Services = ({ intro }: { intro?: string } = {}) => (
  <section id="diensten" className="border-y border-[#DDD9CC] bg-white">
    <div className="container mx-auto flex max-w-[1300px] flex-col gap-12 px-6 py-20 sm:px-8 sm:py-24 lg:px-10">
      <div className="max-w-3xl">
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Diensten</span>
        <h2 className="mt-4 text-4xl font-medium leading-[1.04] text-ink sm:text-5xl lg:text-[3.75rem]">
          Schoonmaak voor plekken waar het ertoe doet.
        </h2>
        {intro && <p className="mt-5 max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">{intro}</p>}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Link
              key={service.title}
              href={service.href}
              data-track={`dienstkaart_${service.href.replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "")}`}
              className="group flex min-h-[285px] flex-col gap-5 border-t-2 border-accent bg-[#F5F3EE] p-7 transition-transform duration-200 hover:-translate-y-1 sm:p-8"
            >
              <Icon aria-hidden="true" className="h-9 w-9 text-accent" strokeWidth={1.6} />
              <div>
                <h3 className="text-2xl font-semibold text-ink sm:text-[1.75rem]">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-stone-600 sm:text-base sm:leading-7">{service.description}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-2 border-t border-[#DDD9CC] pt-4 text-sm font-semibold text-accent">
                Bekijk de dienst
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  </section>
);
