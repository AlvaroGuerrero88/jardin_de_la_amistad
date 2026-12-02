"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { WhatsAppCTA } from "@/components/WhatsAppProvider";
import { SEDES, messageForPage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function WhatsAppButton() {
    const pathname = usePathname();
    // En la ficha, en celular taparía los campos: allí el enlace va dentro del formulario.
    const hiddenOnMobile = pathname === "/ficha-inscripcion";

    // Se esconde mientras se ven los botones de la portada (no repetir el llamado) y en el pie (no tapar sus enlaces).
    const [overHeroCta, setOverHeroCta] = useState(false);
    const [atFooter, setAtFooter] = useState(false);
    useEffect(() => {
        const observers: IntersectionObserver[] = [];
        const watch = (selector: string, set: (value: boolean) => void, rootMargin?: string) => {
            const target = document.querySelector(selector);
            set(false);
            if (!target) return;
            const observer = new IntersectionObserver(([entry]) => set(entry.isIntersecting), { rootMargin });
            observer.observe(target);
            observers.push(observer);
        };
        // El menú fijo mide 64 px: lo que queda debajo de él ya no se ve.
        watch("[data-hero-cta]", setOverHeroCta, "-64px 0px 0px 0px");
        watch("footer", setAtFooter);
        return () => observers.forEach((observer) => observer.disconnect());
    }, [pathname]);

    const hidden = overHeroCta || atFooter;

    return (
        <div
            inert={hidden}
            className={cn(
                "fixed right-4 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 transition-[translate,opacity,visibility] duration-300 ease-out motion-reduce:transition-none md:right-6 md:bottom-6",
                hidden && "invisible translate-y-4 opacity-0",
                hiddenOnMobile && "hidden md:block"
            )}
        >
            <WhatsAppCTA
                message={messageForPage(pathname)}
                number={SEDES.find((sede) => sede.page === pathname)?.whatsapp}
                className="h-14 min-h-14 w-14 gap-0 p-0 shadow-[0_6px_20px_rgba(11,122,69,0.35)] md:h-12 md:min-h-12 md:w-auto md:gap-2 md:px-5 md:text-base"
            >
                <span className="sr-only md:not-sr-only">Escríbenos</span>
                <span className="sr-only"> por WhatsApp</span>
            </WhatsAppCTA>
        </div>
    );
}
