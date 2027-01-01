"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// Indicadores por edad (CDC, «Aprenda los signos. Reaccione pronto.»), revisados por la Lic. Noelia Portal.
const AGES = [
    {
        id: "a18",
        label: "18 meses",
        heading: "A los 18 meses, la mayoría de niños:",
        items: [
            "Intenta decir tres palabras o más, además de mamá o papá",
            "Sigue instrucciones de 1 paso sin gestos, como entregarte un juguete cuando le dices «dámelo»",
            "Señala para mostrarte algo que le llama la atención",
        ],
        photo: { src: "/images/terapias/nino-18m.jpg", alt: "Niña de 18 meses sonriendo mientras se sostiene de un gimnasio de madera" },
    },
    {
        id: "a2",
        label: "2 años",
        heading: "A los 2 años, la mayoría de niños:",
        items: [
            "Señala cosas en un libro cuando le preguntas, como «¿dónde está el osito?»",
            "Dice al menos dos palabras juntas, como «más leche»",
            "Señala al menos 2 partes del cuerpo cuando se lo pides",
        ],
        photo: { src: "/images/terapias/nino-2a.jpg", alt: "Niño de 2 años apilando aros de colores" },
    },
    {
        id: "a3",
        label: "3 años",
        heading: "A los 3 años, la mayoría de niños:",
        items: [
            "Conversa contigo usando por lo menos dos frases de intercambio",
            "Hace preguntas con «quién», «qué», «dónde» o «por qué»",
            "Habla lo suficientemente bien como para que otros lo entiendan, la mayor parte del tiempo",
        ],
        photo: { src: "/images/terapias/nino-3a.jpg", alt: "Niña de 3 años sonriendo mientras arma una torre de aros" },
    },
    {
        id: "a4",
        label: "4 años",
        heading: "A los 4 años, la mayoría de niños:",
        items: [
            "Forma oraciones con 4 o más palabras",
            "Cuenta al menos una cosa que pasó en su día, como «jugué al fútbol»",
            "Responde preguntas sencillas como «¿para qué es el abrigo?»",
        ],
        photo: { src: "/images/terapias/nino-4a.jpg", alt: "Niño de 4 años armando un rompecabezas de animales" },
    },
] as const;

type AgeId = (typeof AGES)[number]["id"];

export function AgeSignals() {
    const [ageId, setAgeId] = useState<AgeId>("a2");
    const reduceMotion = useReducedMotion();
    const age = AGES.find((item) => item.id === ageId) ?? AGES[1];

    // Cambio suave de edad: aparece con un leve zoom; sin animación si la familia la desactivó.
    const fade = reduceMotion
        ? { initial: false as const, animate: { opacity: 1 }, exit: { opacity: 1 }, transition: { duration: 0 } }
        : {
              initial: { opacity: 0, scale: 0.96 },
              animate: { opacity: 1, scale: 1 },
              exit: { opacity: 0, scale: 0.98 },
              transition: { duration: 0.3, ease: "easeOut" as const },
          };

    return (
        <>
            <div
                role="group"
                aria-label="Edad"
                className="-mx-[18px] mt-[22px] flex gap-2.5 overflow-x-auto px-[18px] pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
            >
                {AGES.map((item) => {
                    const active = item.id === ageId;
                    return (
                        <button
                            key={item.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setAgeId(item.id)}
                            className={cn(
                                "min-h-12 flex-none rounded-full border-2 px-5 text-base text-navy transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 motion-reduce:transform-none",
                                active ? "border-star bg-star font-bold" : "border-line bg-white font-semibold hover:border-star",
                            )}
                        >
                            {item.label}
                        </button>
                    );
                })}
            </div>

            <div className="mt-5 flex flex-col gap-6 rounded-[20px] bg-white p-5 md:flex-row md:items-center">
                <div aria-live="polite" className="min-w-0 flex-1">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div key={age.id} {...fade}>
                            <p className="mb-3 text-lg font-bold">{age.heading}</p>
                            <ul className="list-disc pl-[22px] text-[17px] leading-[1.7]">
                                {age.items.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* En celular la foto va arriba del texto; en pantallas grandes, a la derecha */}
                <div className="relative order-first aspect-[4/3] w-full flex-none overflow-hidden rounded-[20px] md:order-none md:w-[360px] md:max-w-[45%]">
                    <AnimatePresence initial={false}>
                        <motion.div key={age.id} className="absolute inset-0" {...fade}>
                            <Image src={age.photo.src} alt={age.photo.alt} fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </>
    );
}
