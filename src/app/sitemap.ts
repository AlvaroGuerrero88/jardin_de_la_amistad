import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/nido-miraflores", priority: 0.9 },
    { path: "/nido-surquillo", priority: 0.9 },
    { path: "/cuna", priority: 0.8 },
    { path: "/nido", priority: 0.8 },
    { path: "/terapias", priority: 0.8 },
    { path: "/after-school", priority: 0.7 },
    { path: "/talleres-verano", priority: 0.7 },
    { path: "/contacto", priority: 0.7 },
    { path: "/ficha-inscripcion", priority: 0.5 },
    { path: "/politica-de-privacidad", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
    return pages.map((page) => ({
        url: `${SITE_URL}${page.path === "/" ? "" : page.path}`,
        changeFrequency: "monthly",
        priority: page.priority,
    }));
}
