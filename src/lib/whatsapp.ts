// Números con código de país (51 = Perú), sin "+" ni espacios.
export const WHATSAPP_NUMBERS = {
    principal: "51902159500",
    miraflores: "51905455922",
    lasPalomas: "51902159500",
};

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

export function whatsappLinkForPage(path: string) {
    return whatsappLink(MESSAGES[path] ?? DEFAULT_MESSAGE);
}
