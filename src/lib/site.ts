import type { Metadata } from "next";
import { SEDES } from "@/lib/whatsapp";

// Datos públicos del nido: una sola fuente para metadatos, JSON-LD, sitemap y llms.txt.
export const SITE_URL = "https://www.jardindelaamistad.edu.pe";
export const SITE_NAME = "Nido Jardín de la Amistad";
export const SHORT_NAME = "Jardín de la Amistad";
export const FOUNDED = "1991";
// Código de la etiqueta <meta name="google-site-verification" content="..."> de Google Search Console.
export const GOOGLE_VERIFICATION = "at1vO9U_nqUl0usod5VTrxXZmssi4gvShLIpcEYO0sc";
export const HOURS = { days: "lunes a viernes", opens: "08:00", closes: "17:00" };
export const SOCIAL = [
    "https://www.facebook.com/jardindelaamistad",
    "https://www.instagram.com/nidojardindelaamistad/",
    "https://www.tiktok.com/@nidojardindelaamistad",
];

// Sede a la que se postula en la ficha de inscripción, con la empresa que recibe los datos.
export const SEDE_IDS = ["las-palomas", "miraflores"] as const;
export type SedeId = (typeof SEDE_IDS)[number];

export const SEDE_FICHA: Record<SedeId, { name: string; address: string; company: string; ruc: string; domicile: string }> = {
    "las-palomas": {
        name: "Las Palomas",
        address: "Calle Las Palomas 213, Surquillo",
        company: "CG Palomitas del Jardín de la Amistad S.A.C.",
        ruc: "20607852546",
        domicile: "Calle Las Palomas 213, Surquillo, Lima",
    },
    miraflores: {
        name: "Miraflores",
        address: "Calle General Suárez 1310, Miraflores",
        company: "Jardín de la Amistad S.A.C.",
        ruc: "20506548421",
        domicile: "Calle General Suárez 1310, Miraflores, Lima",
    },
};

type Sede = (typeof SEDES)[number];

// "905 455 922" → "+51 905 455 922"; "01 304 2922" → "+51 1 304 2922"
export function phoneE164(phone: string) {
    return phone.startsWith("01") ? `+51 1 ${phone.slice(3)}` : `+51 ${phone}`;
}

const ORG_ID = `${SITE_URL}/#organizacion`;
const sedeId = (sede: Sede) => `${SITE_URL}${sede.page}#sede`;

export function sedeJsonLd(sede: Sede) {
    return {
        "@type": ["Preschool", "ChildCare"],
        "@id": sedeId(sede),
        name: `${SITE_NAME} – Sede ${sede.name}`,
        url: `${SITE_URL}${sede.page}`,
        image: `${SITE_URL}${sede.image}`,
        telephone: sede.phones.map(phoneE164),
        address: {
            "@type": "PostalAddress",
            streetAddress: sede.street,
            addressLocality: sede.district,
            addressRegion: "Lima",
            addressCountry: "PE",
        },
        geo: { "@type": "GeoCoordinates", ...sede.geo },
        hasMap: sede.map,
        openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: HOURS.opens,
            closes: HOURS.closes,
        },
        audience: { "@type": "PeopleAudience", suggestedMinAge: 1, suggestedMaxAge: 5 },
        foundingDate: FOUNDED,
        sameAs: SOCIAL,
        parentOrganization: { "@id": ORG_ID },
    };
}

export function organizationJsonLd() {
    return {
        "@type": ["Organization", "EducationalOrganization"],
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: "Jardín de la Amistad",
        url: SITE_URL,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 1024, height: 417 },
        image: `${SITE_URL}/og.jpg`,
        description: "Cuna y nido para niños de 1 a 5 años en Miraflores y Surquillo (Lima, Perú), desde 1991. Aprendizaje activo a través del juego.",
        foundingDate: FOUNDED,
        sameAs: SOCIAL,
        telephone: phoneE164(SEDES[1].phones[1]),
        areaServed: ["Miraflores", "Surquillo", "Lima"],
        subOrganization: SEDES.map((sede) => ({ "@id": sedeId(sede) })),
    };
}

// Nombre del sitio que Google muestra en los resultados; va en la página de inicio.
export function websiteJsonLd() {
    return {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#web`,
        name: SHORT_NAME,
        alternateName: SITE_NAME,
        url: `${SITE_URL}/`,
        inLanguage: "es-PE",
        publisher: { "@id": ORG_ID },
    };
}

export function faqJsonLd(questions: readonly { q: string; a: string }[]) {
    return {
        "@type": "FAQPage",
        mainEntity: questions.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
    };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${SITE_URL}${item.path}`,
        })),
    };
}

// Metadatos de cada página: título y descripción propios, URL canónica y vista previa al compartir.
// (Open Graph no se hereda campo por campo: cada página repite la imagen.)
export function pageMetadata({ title, description, path, image = "/og.jpg", absoluteTitle = false }: { title: string; description: string; path: string; image?: string; absoluteTitle?: boolean }): Metadata {
    const shareTitle = absoluteTitle ? title : `${title} | ${SHORT_NAME}`;
    return {
        title: absoluteTitle ? { absolute: title } : title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "es_PE",
            siteName: SITE_NAME,
            url: path,
            title: shareTitle,
            description,
            images: [{ url: image, width: 1200, height: 630, alt: "Maestra abrazando a niños del Nido Jardín de la Amistad, junto al logo" }],
        },
        twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
    };
}
