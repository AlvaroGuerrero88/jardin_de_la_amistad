"use client";

import { usePathname } from "next/navigation";
import { WhatsAppCTA } from "@/components/WhatsAppProvider";
import { messageForPage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function WhatsAppButton() {
    const pathname = usePathname();
    // En la ficha, en celular taparía los campos: allí el enlace va dentro del formulario.
    const hiddenOnMobile = pathname === "/ficha-inscripcion";

    return (
        <div
            className={cn(
                "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white px-4 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] md:inset-x-auto md:right-6 md:bottom-6 md:border-0 md:bg-transparent md:p-0",
                hiddenOnMobile && "hidden md:block"
            )}
        >
            <WhatsAppCTA message={messageForPage(pathname)} className="w-full md:w-auto md:shadow-lg">
                Escríbenos por WhatsApp
            </WhatsAppCTA>
        </div>
    );
}
