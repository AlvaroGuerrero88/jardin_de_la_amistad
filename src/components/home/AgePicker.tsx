"use client";

import { useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { SEDES, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const ages = [
    { label: "5 a 11 meses", program: "Estimulación Temprana" },
    { label: "1 a 2 años", program: "Cuna" },
    { label: "3 a 5 años", program: "Nido" },
];

const chip = (active: boolean) =>
    cn("min-h-12 rounded-full border-2 px-5 font-semibold transition-colors", active ? "border-star bg-star text-ink" : "border-gray-300 bg-white text-ink hover:border-star");

export function AgePicker() {
    const [age, setAge] = useState(ages[2]);
    const [sede, setSede] = useState<(typeof SEDES)[number]>(SEDES[0]);

    const message = `Hola, mi hijo(a) tiene ${age.label === "5 a 11 meses" ? "entre 5 y 11 meses" : "de " + age.label} y quiero información de ${age.program} en la sede ${sede.name} para la Admisión 2027.`;

    return (
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-12">
            <div className="flex flex-col gap-5">
                <fieldset>
                    <legend className="mb-2 font-semibold">Edad</legend>
                    <div className="flex flex-wrap gap-2">
                        {ages.map((option) => (
                            <button key={option.label} type="button" aria-pressed={option === age} onClick={() => setAge(option)} className={chip(option === age)}>{option.label}</button>
                        ))}
                    </div>
                </fieldset>
                <fieldset>
                    <legend className="mb-2 font-semibold">Sede</legend>
                    <div className="flex flex-wrap gap-2">
                        {SEDES.map((option) => (
                            <button key={option.id} type="button" aria-pressed={option.id === sede.id} onClick={() => setSede(option)} className={chip(option.id === sede.id)}>
                                {option.id === "las-palomas" ? "Las Palomas, Surquillo" : option.name}
                            </button>
                        ))}
                    </div>
                </fieldset>
            </div>
            <div className="flex flex-col gap-4">
                <p aria-live="polite" className="flex gap-3 rounded-3xl rounded-br-md border border-yellow-200 bg-white px-5 py-4 shadow-sm">
                    <WhatsAppIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-whatsapp" />
                    <span>{message}</span>
                </p>
                <a href={whatsappLink(message, sede.whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "whatsapp", size: "lg" })}>
                    <WhatsAppIcon className="h-6 w-6" /> Enviar por WhatsApp
                </a>
            </div>
        </div>
    );
}
