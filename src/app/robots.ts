import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Buscadores y asistentes de IA pueden leer todo el sitio.
const BOTS = ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "Google-Extended", "ClaudeBot", "Claude-SearchBot", "Applebot"];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [...BOTS.map((userAgent) => ({ userAgent, allow: "/" })), { userAgent: "*", allow: "/" }],
        sitemap: `${SITE_URL}/sitemap.xml`,
        host: SITE_URL,
    };
}
