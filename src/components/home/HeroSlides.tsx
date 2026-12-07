"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const INTERVAL = 6000;

// "position" encuadra las caras; "origin" es hacia dónde se acerca el zoom.
const slides = [
    { src: "/hero/portada/mural.jpg", alt: "Bebé sonriente pintando con las manos un gran mural de colores", position: "object-[70%_28%] md:object-[68%_30%]", origin: "origin-[70%_30%]" },
    { src: "/hero/portada/abrazo.jpg", alt: "Maestra abrazando a niños del Jardín de la Amistad", position: "object-[72%_35%] md:object-[50%_35%]", origin: "origin-[65%_40%]" },
    { src: "/hero/portada/pintura.jpg", alt: "Niños pequeños pintando con las manos", position: "object-[57%_18%] md:object-[50%_15%]", origin: "origin-[55%_25%]" },
    { src: "/hero/portada/juego.jpg", alt: "Niños jugando con cajas en el parque", position: "object-[60%_50%] md:object-[50%_60%]", origin: "origin-[60%_60%]" },
    { src: "/hero/portada/palomas.jpg", alt: "Cuatro niños sonrientes saludando con los brazos en alto en un pasillo de la sede Las Palomas", position: "object-[90%_35%] md:object-[94%_35%] lg:object-[96%_35%]", origin: "origin-[68%_35%]" },
];

export function HeroSlides() {
    const [{ current, previous }, setView] = useState<{ current: number; previous: number | null }>({ current: 0, previous: null });
    const [paused, setPaused] = useState(false);
    const [loadRest, setLoadRest] = useState(false);
    const loaded = useRef(new Set<number>());

    const show = (index: number) => {
        setLoadRest(true);
        setView((view) => (view.current === index ? view : { current: index, previous: view.current }));
    };

    // Las demás fotos esperan a que termine de cargar lo importante.
    useEffect(() => {
        const timer = window.setTimeout(() => setLoadRest(true), 2000);
        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = window.setInterval(() => {
            setView((view) => {
                const next = (view.current + 1) % slides.length;
                return loaded.current.has(next) ? { current: next, previous: view.current } : view;
            });
        }, INTERVAL);
        // "current" reinicia la cuenta cuando la persona elige una foto.
        return () => window.clearInterval(timer);
    }, [paused, current]);

    // El botón de pausa detiene también las estrellas y la onda.
    useEffect(() => {
        document.documentElement.dataset.motion = paused ? "paused" : "running";
        return () => {
            delete document.documentElement.dataset.motion;
        };
    }, [paused]);

    return (
        // En celular la foto va arriba, nítida y sin velo, y el texto debajo; desde tableta el contenedor
        // deja de ocupar espacio y la foto se corre a la derecha fundiéndose con el crema.
        <div className="relative h-[min(45svh,calc(100svh-400px))] min-h-[200px] md:static md:h-auto md:min-h-0">
            <div className="absolute inset-0 overflow-hidden rounded-b-[2.5rem] md:left-[30%] md:rounded-none lg:left-[18%]">
                {slides.map((slide, index) => (
                    <div
                        key={slide.src}
                        aria-hidden={index !== current}
                        className={cn(
                            "absolute inset-0 overflow-hidden",
                            index === current ? "z-[2]" : index === previous ? "z-[1]" : "invisible",
                            index === current && previous !== null && "hero-fade"
                        )}
                    >
                        {(index === 0 || loadRest) && (
                            <Image
                                src={slide.src}
                                alt={slide.alt}
                                fill
                                priority={index === 0}
                                loading={index === 0 ? undefined : "eager"}
                                sizes="(max-width: 767px) 600px, (max-width: 1023px) 100vw, 82vw"
                                onLoad={() => loaded.current.add(index)}
                                className={cn("ken-burns object-cover", slide.position, slide.origin)}
                            />
                        )}
                    </div>
                ))}
            </div>

            {/* Degradado crema solo desde tableta: nace a la izquierda y se desvanece sobre la foto, sin tapar las caras */}
            <div className="absolute inset-0 z-[3] hidden bg-linear-to-r from-cream from-30% via-cream/85 via-55% to-transparent to-80% md:block lg:from-18% lg:via-cream/85 lg:via-42% lg:to-62%" />

            <div className="absolute bottom-3 right-3 z-20 flex items-center rounded-full bg-white/85 shadow-sm md:bottom-24 md:right-8 md:px-2">
                <div className="hidden md:flex">
                    {slides.map((slide, index) => (
                        <button key={slide.src} type="button" onClick={() => show(index)} aria-label={`Ver foto ${index + 1} de ${slides.length}`} aria-current={index === current} className="flex h-11 w-9 items-center justify-center">
                            <span className={cn("h-2.5 rounded-full transition-[width,background-color] duration-500", index === current ? "w-7 bg-navy" : "w-2.5 bg-navy/35")} />
                        </button>
                    ))}
                </div>
                <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Reanudar el movimiento" : "Pausar el movimiento"} className="flex h-11 w-11 items-center justify-center rounded-full text-navy motion-reduce:hidden">
                    {paused ? <Play className="h-5 w-5 fill-current" aria-hidden="true" /> : <Pause className="h-5 w-5 fill-current" aria-hidden="true" />}
                </button>
            </div>
        </div>
    );
}
