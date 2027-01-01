// Números con código de país (51 = Perú), sin "+" ni espacios.
export const WHATSAPP_NUMBERS = {
    principal: "51902159500",
    miraflores: "51905455922",
    lasPalomas: "51902159500",
};

export const SEDES = [
    {
        id: "miraflores",
        name: "Miraflores",
        district: "Miraflores",
        street: "General Suárez 1310",
        address: "General Suárez 1310, Miraflores",
        page: "/nido-miraflores",
        whatsapp: WHATSAPP_NUMBERS.miraflores,
        phones: ["905 455 922"],
        map: "https://maps.app.goo.gl/EcPFAqU61mAs9v678",
        // Pin del lugar en Google Maps (parámetros !3d/!4d del enlace de "map").
        geo: { latitude: -12.1070693, longitude: -77.027768 },
        embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.074209355445!2d-77.03254401683809!3d-12.107072211661523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c86b5821500b%3A0xf6d1769d6d64ca7e!2sNido%20Jard%C3%ADn%20de%20La%20Amistad!5e0!3m2!1ses-419!2spe!4v1764206745023!5m2!1ses-419!2spe",
        image: "/images/sedes/miraflores.jpg",
    },
    {
        id: "las-palomas",
        name: "Las Palomas",
        district: "Surquillo",
        street: "Las Palomas 213",
        address: "Las Palomas 213, Surquillo",
        page: "/nido-surquillo",
        whatsapp: WHATSAPP_NUMBERS.lasPalomas,
        phones: ["01 304 2922", "902 159 500"],
        map: "https://maps.app.goo.gl/FkLHW4pyck1sAtfr5",
        geo: { latitude: -12.1061025, longitude: -77.0257415 },
        embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.074209355445!2d-77.03254401683809!3d-12.107072211661523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c86ce9aa74e3%3A0x72dc1d2ffe18a0f9!2sNido%20Jard%C3%ADn%20de%20la%20Amistad!5e0!3m2!1ses-419!2spe!4v1764206830615!5m2!1ses-419!2spe",
        image: "/images/sedes/palomas.jpg",
    },
] as const;

// Terapias: todas las consultas van a la sede Las Palomas.
export const TERAPIAS_MESSAGE = "Hola, quisiera información sobre la terapia de lenguaje en el Jardín de la Amistad.";
export const TERAPIAS_WAITLIST_MESSAGE = "Hola, quisiera unirme a la lista de espera de terapias del Jardín de la Amistad.";

// Mensaje prellenado de cada página.
const MESSAGES: Record<string, string> = {
    "/": "Hola, quiero información sobre la Admisión 2027",
    "/cuna": "Hola, quiero información sobre el programa de Cuna",
    "/nido": "Hola, quiero información sobre el programa de Nido",
    "/after-school": "Hola, quiero información sobre After School",
    "/talleres-verano": "Hola, quiero información sobre los Talleres de Verano 2027",
    "/ficha-inscripcion": "Hola, quiero información sobre la Ficha de Inscripción 2027",
    "/nido-miraflores": "Hola, quiero información sobre la sede Miraflores",
    "/nido-surquillo": "Hola, quiero información sobre la sede Las Palomas (Surquillo)",
    "/terapias": TERAPIAS_MESSAGE,
};

// Páginas que escriben directo a una sede, sin preguntar cuál.
const PAGE_NUMBERS: Record<string, string> = {
    "/terapias": WHATSAPP_NUMBERS.lasPalomas,
    ...Object.fromEntries(SEDES.map((sede) => [sede.page, sede.whatsapp])),
};

const DEFAULT_MESSAGE = "Hola, quiero información sobre el Nido Jardín de la Amistad";

export function whatsappLink(message: string, number = WHATSAPP_NUMBERS.principal) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function messageForPage(path: string) {
    return MESSAGES[path] ?? DEFAULT_MESSAGE;
}

// Número directo de la página, o undefined para que la familia elija la sede.
export function numberForPage(path: string): string | undefined {
    return PAGE_NUMBERS[path];
}
