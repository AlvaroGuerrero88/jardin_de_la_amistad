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
        address: "General Suárez 1310, Miraflores",
        whatsapp: WHATSAPP_NUMBERS.miraflores,
        phones: ["905 455 922"],
        map: "https://maps.app.goo.gl/EcPFAqU61mAs9v678",
        image: "/images/sedes/miraflores.jpg",
    },
    {
        id: "las-palomas",
        name: "Las Palomas",
        address: "Las Palomas 213, Surquillo",
        whatsapp: WHATSAPP_NUMBERS.lasPalomas,
        phones: ["01 304 2922", "902 159 500"],
        map: "https://maps.app.goo.gl/FkLHW4pyck1sAtfr5",
        image: "/images/sedes/palomas.jpg",
    },
] as const;

// Mensaje prellenado de cada página.
const MESSAGES: Record<string, string> = {
    "/": "Hola, quiero información sobre la Admisión 2027",
    "/cuna": "Hola, quiero información sobre el programa de Cuna",
    "/nido": "Hola, quiero información sobre el programa de Nido",
    "/after-school": "Hola, quiero información sobre After School",
    "/talleres-verano": "Hola, quiero información sobre los Talleres de Verano 2027",
    "/ficha-inscripcion": "Hola, quiero información sobre la Ficha de Inscripción 2027",
};

const DEFAULT_MESSAGE = "Hola, quiero información sobre el Nido Jardín de la Amistad";

export function whatsappLink(message: string, number = WHATSAPP_NUMBERS.principal) {
    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function messageForPage(path: string) {
    return MESSAGES[path] ?? DEFAULT_MESSAGE;
}
