"use client";

import { useEffect } from "react";

// Hace aparecer los elementos con data-reveal al llegar a ellos.
// Solo oculta lo que aún no se ve, así que sin JavaScript todo el contenido está visible.
export function ScrollReveal() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    const element = entry.target as HTMLElement;
                    if (entry.isIntersecting) {
                        element.dataset.shown = "true";
                        observer.unobserve(element);
                    } else {
                        element.dataset.shown = "false";
                    }
                }
            },
            // Se activa cuando el elemento está a un 15 % de pantalla de entrar.
            // El margen superior cuenta como visto todo lo que quedó por encima (por ejemplo, al saltar a un ancla).
            { rootMargin: "100000px 0px 15% 0px" }
        );

        const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
        elements.forEach((element) => observer.observe(element));
        return () => {
            observer.disconnect();
            elements.forEach((element) => delete element.dataset.shown);
        };
    }, []);

    return null;
}
