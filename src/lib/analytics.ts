import { SEDES } from "@/lib/whatsapp";

export const GA_ID = "G-LQEJNC4HB5";

declare global {
    interface Window {
        gtag?: (...args: unknown[]) => void;
    }
}

export function track(event: string, params: Record<string, string>) {
    window.gtag?.("event", event, params);
}

const digits = (text: string) => text.replace(/\D/g, "");

// Nombre de la sede a partir de un enlace de WhatsApp, un teléfono o un mapa.
export function sedeFromHref(href: string) {
    const found = SEDES.find((sede) => {
        if (href.includes(sede.map)) return true;
        if (href.includes("wa.me/")) return href.includes(`wa.me/${sede.whatsapp}`);
        if (href.startsWith("tel:")) return sede.phones.some((phone) => digits(href).endsWith(digits(phone).replace(/^01/, "1")));
        return false;
    });
    return found?.name ?? "sin sede";
}
