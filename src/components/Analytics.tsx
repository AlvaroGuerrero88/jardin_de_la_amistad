"use client";

import Script from "next/script";
import { useEffect } from "react";
import { GA_ID, sedeFromHref, track } from "@/lib/analytics";

const label = (element: HTMLElement) => (element.getAttribute("aria-label") || element.textContent || "").replace(/\s+/g, " ").trim().slice(0, 100);

// Google Analytics 4 y un solo escucha de clics para todo el sitio.
export function Analytics() {
    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            const link = (event.target as HTMLElement | null)?.closest?.("a");
            if (!link) return;
            const href = link.getAttribute("href") ?? "";
            const pagina = window.location.pathname;

            if (href.includes("wa.me/")) {
                // El botón que abre la ventana de sedes no cuenta: cuenta el clic en la sede elegida.
                if (link.getAttribute("aria-haspopup") === "dialog") return;
                track("whatsapp_click", {
                    sede: link.dataset.sede ?? sedeFromHref(href),
                    pagina,
                    boton: link.dataset.origen || label(link),
                });
            } else if (href.startsWith("tel:")) {
                track("phone_click", { sede: sedeFromHref(href), pagina, telefono: href.slice(4) });
            } else if (href.includes("maps.app.goo.gl") || href.includes("google.com/maps")) {
                track("directions_click", { sede: sedeFromHref(href), pagina });
            } else if (link.getAttribute("download")?.toLowerCase().endsWith(".pdf")) {
                track("ficha_pdf_download", { pagina });
            }
        };
        document.addEventListener("click", onClick, true);
        return () => document.removeEventListener("click", onClick, true);
    }, []);

    return (
        <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
                {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
        </>
    );
}
