import { SEDE_FICHA } from "@/lib/site";
import {
    activeParents,
    needsTutor,
    type InscriptionData,
    type ParentData,
    type ParentKey,
} from "@/lib/schemas/inscriptionSchema";

// Textos compartidos por la ficha, el PDF y el correo, para que digan exactamente lo mismo.

export const PRIVACY_EMAIL = "secretaria@jardindelaamistad.edu.pe";
export const PRIVACY_PATH = "/politica-de-privacidad";

// "signature" va completo ("Firma del padre") para no armar "de" + "el padre".
export const PARENT_LABELS: Record<ParentKey, { title: string; signature: string; relationship: string }> = {
    mother: { title: "Datos de la madre", signature: "Firma de la madre", relationship: "Madre" },
    father: { title: "Datos del padre", signature: "Firma del padre", relationship: "Padre" },
    tutor: { title: "Tutor(a) legal", signature: "Firma del tutor(a) legal", relationship: "Tutor(a) legal" },
};

export const CONSENT_KEYS = ["privacy", "sensitive", "photos", "marketing"] as const;
export type ConsentKey = (typeof CONSENT_KEYS)[number];

export const CONSENT_TEXTS: Record<ConsentKey, string> = {
    privacy:
        "Acepto la Política de privacidad y autorizo el uso de mis datos y los de mi hijo(a) para la matrícula y la gestión educativa, incluido el uso de proveedores tecnológicos fuera del Perú.",
    sensitive:
        "Autorizo expresamente el uso de los datos de salud y desarrollo de mi hijo(a), y de los datos sensibles que entregué, para su cuidado y atención en el jardín.",
    photos: "Autorizo publicar fotos y videos de mi hijo(a) en las redes sociales y la web del nido Jardín de la Amistad.",
    marketing: "Acepto recibir información y novedades del Jardín de la Amistad.",
};

export function sedeInfo(sede: InscriptionData["sede"] | undefined) {
    return sede ? SEDE_FICHA[sede] : undefined;
}

// Aviso corto del paso 5, sin la frase del enlace (se agrega aparte).
export function privacyNotice(sede: InscriptionData["sede"] | undefined): string {
    const info = sedeInfo(sede);
    const who = info ? `${info.company}, RUC ${info.ruc}` : "el Jardín de la Amistad";
    return `Tus datos y los de tu hijo(a) los recibe ${who}. Los usamos para la matrícula, el servicio educativo y el cuidado de tu hijo(a), y los guardamos 1 año si no se concreta la matrícula. Puedes pedir acceso, corrección o eliminación en ${PRIVACY_EMAIL}.`;
}

const SIGNATURE_FIELDS = {
    mother: "signatures.motherSignature",
    father: "signatures.fatherSignature",
    tutor: "signatures.tutorSignature",
} as const satisfies Record<ParentKey, string>;

export type SignatureField = (typeof SIGNATURE_FIELDS)[ParentKey];

// Quiénes firman: madre y padre si no marcaron "No aplica", y el tutor(a) si hace falta.
export function signers(parents: InscriptionData["parents"] | undefined) {
    return activeParents(parents).map((key) => ({
        key,
        field: SIGNATURE_FIELDS[key],
        signatureKey: SIGNATURE_FIELDS[key].replace("signatures.", "") as keyof InscriptionData["signatures"],
        label: PARENT_LABELS[key].signature,
        name: parents?.[key]?.fullName?.trim() ?? "",
    }));
}

// Correo para responder: el del primer bloque que aplica.
export function contactEmail(data: InscriptionData): string | undefined {
    for (const key of activeParents(data.parents)) {
        const email = data.parents[key]?.email?.trim();
        if (email) return email;
    }
    return undefined;
}

const EMPTY_PARENT = (parent: ParentData): ParentData => ({
    notApplicable: true,
    notApplicableReason: parent.notApplicableReason,
});

// Antes de enviar o generar el PDF se quitan los datos de los bloques que no aplican
// (pueden quedar de antes de marcar "No aplica") y las firmas de quien no firma.
export function cleanInscription(data: InscriptionData): InscriptionData {
    const { mother, father } = data.parents;
    const parents = {
        mother: mother.notApplicable ? EMPTY_PARENT(mother) : { ...mother, notApplicable: false, notApplicableReason: undefined },
        father: father.notApplicable ? EMPTY_PARENT(father) : { ...father, notApplicable: false, notApplicableReason: undefined },
        tutor: needsTutor(data.parents) ? { ...data.parents.tutor, notApplicable: false, notApplicableReason: undefined } : {},
    };
    const signatures: InscriptionData["signatures"] = {};
    for (const signer of signers(parents)) {
        signatures[signer.signatureKey] = data.signatures?.[signer.signatureKey];
    }
    const consents = {
        privacy: Boolean(data.consents?.privacy),
        sensitive: Boolean(data.consents?.sensitive),
        photos: Boolean(data.consents?.photos),
        marketing: Boolean(data.consents?.marketing),
    };
    return { ...data, parents, signatures, consents };
}

// "30/12/2026, 15:42" en hora de Lima.
export function formatLimaDateTime(date: Date): string {
    return new Intl.DateTimeFormat("es-PE", {
        timeZone: "America/Lima",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(date);
}

// "1986-02-22" → "22/02/1986". Se separa el texto en lugar de usar new Date("AAAA-MM-DD"),
// que se lee como medianoche UTC y en Lima (UTC-5) mostraría el día anterior.
// Si viene vacío o en otro formato, se devuelve tal cual.
export function formatDatePE(value: string | undefined): string {
    if (!value) return value ?? "";
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
    return match ? `${match[3]}/${match[2]}/${match[1]}` : value;
}
