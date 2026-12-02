import type { MetadataRoute } from "next";
import { SHORT_NAME, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: SITE_NAME,
        short_name: SHORT_NAME,
        description: "Cuna y nido de 1 a 5 años en Miraflores y Surquillo, desde 1991.",
        start_url: "/",
        display: "browser",
        background_color: "#FFF6D6",
        theme_color: "#FFF6D6",
        lang: "es-PE",
        icons: [
            { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
            { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
            { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
    };
}
