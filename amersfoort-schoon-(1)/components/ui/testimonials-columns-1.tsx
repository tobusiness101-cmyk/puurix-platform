"use client";

import React from "react";
import { motion } from "framer-motion";

// Echte klantreviews (bevestigd door Puurix, 1 december 2026).
// Zonder eigen foto tonen we initialen in plaats van een stockfoto.
export const testimonials: Array<{ text: string; image?: string; name: string; role: string }> = [
  {
    text: "Heel tevreden over de service, kwaliteit en de fijne mensen. Ze hebben onze groepsaccommodatie in Lunteren weer tot in de puntjes verzorgd. Een betrouwbare partner voor hotelschoonmaak en housekeeping.",
    image: "/1772042773309.jpg",
    name: "Carin Smand",
    role: "Allegoeds groepshotel Het Bosgoed Lunteren",
  },
  {
    text: "Heldere communicatie en de dieptereiniging supergoed gegaan.",
    image: "/huis.jpg",
    name: "Minerva",
    role: "Particulierhuis in Barneveld",
  },
  {
    text: "De bouwschoonmaak en opleveringsschoonmaak na onze renovatie was in één woord fantastisch. Geen stress, flexibele planning en een bedrijfspand dat direct instapklaar was voor de verhuur.",
    name: "Thomas Bakker",
    role: "Vastgoed Beheer Groep",
  },
];

export const TestimonialsColumn = (props: {
  className?: string;
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 15,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-background"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {testimonials.map(({ text, image, name, role }, i) => (
                <div className="p-8 md:p-10 rounded-2xl border border-border bg-white shadow-premium max-w-sm w-full" key={i}>
                  <div className="text-primary/80 leading-relaxed text-sm md:text-base">"{text}"</div>
                  <div className="flex items-center gap-4 mt-6">
                    {image ? (
                      <img
                        src={image}
                        alt={name}
                        className="h-12 w-12 rounded-full object-cover shadow-sm border border-border"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-accent/10 text-sm font-semibold text-accent shadow-sm"
                      >
                        {name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                      </div>
                    )}
                    <div className="flex flex-col">
                      <div className="font-semibold text-primary tracking-tight leading-5">{name}</div>
                      <div className="text-sm text-primary/60 tracking-tight mt-0.5">{role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.div>
    </div>
  );
};