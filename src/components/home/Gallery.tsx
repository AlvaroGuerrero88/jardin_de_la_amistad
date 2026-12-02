"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";

const photos = [
    { src: "/hero/hero1.jpg", alt: "Niños jugando con cajas en el parque", wide: true },
    { src: "/images/nido/nido-2.jpg", alt: "Niños mostrando sus pinturas" },
    { src: "/hero/hero5.jpg", alt: "Niños pintando un mural" },
    { src: "/hero/hero2.jpg", alt: "Niño y niña en la puerta del nido" },
    { src: "/images/talleres-verano/verano-2.jpg", alt: "Niña mostrando su obra" },
    { src: "/hero/hero3.jpg", alt: "Niños reciclando en el parque", wide: true },
    { src: "/images/talleres-verano/verano-1.jpg", alt: "Niños explorando con espuma" },
    { src: "/hero/slide4.jpg", alt: "Tres niños con el uniforme del nido" },
];

const control = "flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink";

export function Gallery() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [current, setCurrent] = useState(0);

    const show = (index: number) => {
        setCurrent(index);
        dialogRef.current?.showModal();
    };
    const move = (step: number) => setCurrent((value) => (value + step + photos.length) % photos.length);

    return (
        <>
            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-5 md:gap-4">
                {photos.map((photo, index) => (
                    <button
                        key={photo.src}
                        type="button"
                        onClick={() => show(index)}
                        aria-label={`Ampliar foto: ${photo.alt}`}
                        className={cn("relative h-28 overflow-hidden rounded-3xl md:h-56", photo.wide && "col-span-2 h-44")}
                    >
                        <Image src={photo.src} alt={photo.alt} fill sizes={photo.wide ? "(min-width: 768px) 440px, 100vw" : "(min-width: 768px) 220px, 50vw"} className="object-cover transition-transform duration-700 ease-out hover:scale-105 motion-reduce:transform-none" />
                    </button>
                ))}
            </div>

            <dialog
                ref={dialogRef}
                aria-label="Galería de fotos"
                onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}
                onKeyDown={(event) => {
                    if (event.key === "ArrowRight") move(1);
                    if (event.key === "ArrowLeft") move(-1);
                }}
                className="m-auto w-full max-w-5xl bg-transparent p-4 backdrop:bg-navy/80 backdrop:backdrop-blur-sm"
            >
                <Image src={photos[current].src} alt={photos[current].alt} width={1024} height={683} sizes="100vw" className="max-h-[75dvh] w-full rounded-3xl object-contain" />
                <div className="mt-4 flex justify-center gap-3">
                    <button type="button" onClick={() => move(-1)} aria-label="Foto anterior" className={control}><ChevronLeft className="h-6 w-6" /></button>
                    <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar" className={control}><X className="h-6 w-6" /></button>
                    <button type="button" onClick={() => move(1)} aria-label="Foto siguiente" className={control}><ChevronRight className="h-6 w-6" /></button>
                </div>
            </dialog>
        </>
    );
}
