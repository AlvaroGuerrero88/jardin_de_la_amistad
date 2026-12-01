"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

const INTERVAL = 6000;

// "position" encuadra las caras; "origin" es hacia dónde se acerca el zoom.
const slides = [
    { src: "/hero/portada/abrazo.jpg", alt: "Maestra abrazando a niños del Jardín de la Amistad", position: "object-[62%_40%] md:object-[50%_35%]", origin: "origin-[65%_40%]" },
    { src: "/hero/portada/pintura.jpg", alt: "Niños pequeños pintando con las manos", position: "object-[57%_30%] md:object-[50%_15%]", origin: "origin-[55%_25%]" },
    { src: "/hero/portada/amigos.jpg", alt: "Tres amigos con el uniforme del nido", position: "object-[48%_30%] md:object-[50%_25%]", origin: "origin-[50%_35%]" },
    { src: "/hero/portada/juego.jpg", alt: "Niños jugando con cajas en el parque", position: "object-[60%_50%] md:object-[50%_60%]", origin: "origin-[60%_60%]" },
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
        <>
            {/* En computadora la foto se corre a la derecha y se funde con el azul, para que el título no tape caras */}
            <div className="absolute inset-x-0 top-0 h-[72%] overflow-hidden md:h-full lg:left-[18%]">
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

            {/* Velos: aseguran el contraste del texto sobre cualquier foto */}
            <div className="absolute inset-x-0 top-0 z-[3] h-[72.2%] bg-linear-to-t from-night from-5% via-night/65 via-35% to-transparent to-65% md:hidden [@media(max-height:700px)]:via-night/85 [@media(max-height:700px)]:via-60% [@media(max-height:700px)]:to-95%" />
            <div className="absolute inset-0 z-[3] hidden bg-linear-to-r from-night/60 to-transparent md:block lg:from-night lg:from-18% lg:via-night/75 lg:via-42% lg:to-68%" />
            <div className="absolute inset-x-0 bottom-0 z-[3] hidden h-3/5 bg-linear-to-t from-night/90 via-night/75 to-transparent md:block lg:h-1/2 lg:from-night/90 lg:via-night/60" />

            <div className="absolute bottom-12 right-3 z-20 flex items-center rounded-full md:bottom-24 md:right-8 md:bg-night/60 md:px-2">
                <div className="hidden md:flex">
                    {slides.map((slide, index) => (
                        <button key={slide.src} type="button" onClick={() => show(index)} aria-label={`Ver foto ${index + 1} de ${slides.length}`} aria-current={index === current} className="flex h-11 w-9 items-center justify-center focus-visible:outline-white">
                            <span className={cn("h-2.5 rounded-full transition-[width,background-color] duration-500", index === current ? "w-7 bg-coral" : "w-2.5 bg-white")} />
                        </button>
                    ))}
                </div>
                <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Reanudar el movimiento" : "Pausar el movimiento"} className="flex h-11 w-11 items-center justify-center rounded-full text-white focus-visible:outline-white motion-reduce:hidden">
                    {paused ? <Play className="h-5 w-5 fill-current" aria-hidden="true" /> : <Pause className="h-5 w-5 fill-current" aria-hidden="true" />}
                </button>
            </div>
        </>
    );
}
