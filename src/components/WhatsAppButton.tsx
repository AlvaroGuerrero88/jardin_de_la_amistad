"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { whatsappLinkForPage } from "@/lib/whatsapp";

export function WhatsAppButton() {
    const pathname = usePathname();

    // z-[110]: por encima del footer, que usa z-[100].
    // En la ficha, en celular taparía los campos: allí el enlace va dentro del formulario.
    return (
        <a
            href={whatsappLinkForPage(pathname)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escríbenos por WhatsApp"
            className={`fixed bottom-5 right-5 z-[110] ${pathname === "/ficha-inscripcion" ? "hidden md:flex" : "flex"} h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4965]`}
        >
            <WhatsAppIcon className="h-8 w-8" />
        </a>
    );
}
