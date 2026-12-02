"use client";

import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { buttonVariants } from "@/components/ui/button";
import { SEDES, WHATSAPP_NUMBERS, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const OpenWhatsApp = createContext<(message: string, origin: string) => void>(() => {});

// Una sola ventana para todo el sitio: el padre elige la sede y se abre el WhatsApp de esa sede.
export function WhatsAppProvider({ children }: { children: ReactNode }) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [message, setMessage] = useState("");
    // Texto del botón que abrió la ventana, para Analytics.
    const [origin, setOrigin] = useState("");

    const open = (text: string, from: string) => {
        setOrigin(from);
        setMessage(text);
        dialogRef.current?.showModal();
    };
    const close = () => dialogRef.current?.close();

    return (
        <OpenWhatsApp.Provider value={open}>
            {children}
            <dialog
                ref={dialogRef}
                aria-labelledby="whatsapp-titulo"
                onClick={(event) => event.target === event.currentTarget && close()}
                className="mx-auto mt-auto mb-0 w-full max-w-none rounded-t-[28px] bg-white p-0 text-ink backdrop:bg-navy/40 backdrop:backdrop-blur-sm sm:my-auto sm:max-w-md sm:rounded-[28px]"
            >
                <div className="flex flex-col gap-4 p-6 pb-[max(24px,env(safe-area-inset-bottom))]">
                    <div className="flex items-start justify-between gap-4">
                        <h2 id="whatsapp-titulo" className="text-2xl font-semibold">¿A qué sede quieres escribir?</h2>
                        <button type="button" onClick={close} aria-label="Cerrar" className="-mr-2 -mt-1 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full hover:bg-sky-soft">
                            <X className="h-6 w-6" aria-hidden="true" />
                        </button>
                    </div>
                    {SEDES.map((sede) => (
                        <a
                            key={sede.id}
                            href={whatsappLink(`${message} (sede ${sede.name})`, sede.whatsapp)}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-sede={sede.name}
                            data-origen={origin}
                            onClick={close}
                            className={cn(buttonVariants({ variant: "whatsapp" }), "h-auto justify-start gap-4 rounded-3xl px-5 py-4 text-left")}
                        >
                            <WhatsAppIcon className="h-7 w-7 flex-shrink-0" />
                            <span className="whitespace-normal">
                                <span className="block text-lg leading-tight">{sede.name}</span>
                                <span className="block text-sm font-normal">{sede.address}</span>
                            </span>
                        </a>
                    ))}
                </div>
            </dialog>
        </OpenWhatsApp.Provider>
    );
}

interface WhatsAppCTAProps {
    message: string;
    children: ReactNode;
    className?: string;
    // Con número, va directo a esa sede sin preguntar.
    number?: string;
    // Verde lleno solo en los llamados principales; el resto, con borde verde.
    secondary?: boolean;
}

export function WhatsAppCTA({ message, children, className, number, secondary = false }: WhatsAppCTAProps) {
    const open = useContext(OpenWhatsApp);

    // Es un enlace real: si el JavaScript aún no carga, abre el número principal.
    return (
        <a
            href={whatsappLink(message, number ?? WHATSAPP_NUMBERS.principal)}
            target="_blank"
            rel="noopener noreferrer"
            aria-haspopup={number ? undefined : "dialog"}
            onClick={(event) => {
                if (number) return;
                event.preventDefault();
                open(message, event.currentTarget.textContent?.trim() ?? "");
            }}
            className={cn(buttonVariants(secondary ? { variant: "whatsappOutline" } : { variant: "whatsapp", size: "lg" }), className)}
        >
            <WhatsAppIcon className={cn("flex-shrink-0", secondary ? "h-5 w-5" : "h-6 w-6")} />
            {children}
        </a>
    );
}
