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

    // Al llegar al pie de página se esconde para no tapar sus enlaces y teléfonos.
    const [atFooter, setAtFooter] = useState(false);
    useEffect(() => {
        const footer = document.querySelector("footer");
        if (!footer) return;
        const observer = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
        observer.observe(footer);
        return () => observer.disconnect();
    }, [pathname]);

    return (
        <div
            inert={atFooter}
            className={cn(
                "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-4 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] transition-[translate,opacity,visibility] duration-300 md:inset-x-auto md:right-6 md:bottom-6 md:border-0 md:bg-transparent md:p-0",
                atFooter && "invisible translate-y-full opacity-0 md:translate-y-24",
                hiddenOnMobile && "hidden md:block"
            )}
        >
            <WhatsAppCTA message={messageForPage(pathname)} number={SEDES.find((sede) => sede.page === pathname)?.whatsapp} className="w-full md:w-auto md:shadow-lg">
                Escríbenos por WhatsApp
            </WhatsAppCTA>
        </div>
    );
}
