import { z } from "zod";
import { SEDE_IDS } from "@/lib/site";

// Una opción sin marcar llega como null o "": se trata como "sin respuesta" para no bloquear el avance.
const optionalChoice = <const T extends readonly [string, ...string[]]>(options: T) =>
    z.preprocess((value) => value || undefined, z.enum(options).optional());

export const studentSchema = z.object({
    firstName: z.string().min(2, "Obligatorio"),
    lastName: z.string().min(2, "Obligatorio"),
    birthDate: z.string().refine((date) => new Date(date).toString() !== 'Invalid Date', { message: "Fecha inválida" }),
    age: z.string().optional(),
    siblings: z.string().optional(),
    sex: z.string().refine((val) => ["Masculino", "Femenino"].includes(val), { message: "Seleccione sexo" }),
    address: z.string().min(5, "Obligatorio"),
    dni: z.string().length(8, "8 dígitos"),
    fixedPhone: z.string().optional(),
    insurance: z.string().optional(),
});

export const importantInfoSchema = z.object({
    attendedPrevious: z.string().refine((val) => ["Si", "No"].includes(val), { message: "Seleccione" }).optional(),
    previousCenterName: z.string().optional(),
    howFound: z.string().optional(),
    whyChose: z.string().optional(),
    emergencyContact: z.object({
        name: z.string().min(3, "Obligatorio"),
        phone: z.string().min(9, "Obligatorio"),
    }),
    paymentResponsible: z.string({ error: "Seleccione responsable" }).refine((val) => ["Papá", "Mamá", "Otro apoderado"].includes(val), { message: "Seleccione responsable" }),
});

// Madre, padre y tutor(a) legal. El parentesco es fijo según el bloque.
// Los campos se declaran sueltos y los obligatorios se revisan en `parentsSchema`,
// porque dependen de "No aplica" y de si hace falta el tutor(a).
const parentBlockSchema = z.object({
    fullName: z.string().optional(),
    birthDate: z.string().optional(),
    age: z.string().optional(),
    dni: z.string().optional(),
    civilStatus: z.string().optional(),
    nationality: z.string().optional(),
    district: z.string().optional(),
    address: z.string().optional(),
    profession: z.string().optional(),
    educationLevel: z.string().optional(), // Grado de estudios
    jobTitle: z.string().optional(), // Cargo
    workCenter: z.string().optional(),
    workPhone: z.string().optional(),
    mobilePhone: z.string().optional(), // Celular
    email: z.string().optional(),
    languages: z.string().optional(),
    religion: z.string().optional(),
    notApplicable: z.boolean().optional(),
    notApplicableReason: z.string().optional(),
});

export type ParentData = z.infer<typeof parentBlockSchema>;

// Campos obligatorios de cada bloque que aplica.
const requiredParentSchema = z.object({
    fullName: z.string({ error: "Obligatorio" }).min(5, "Obligatorio"),
    dni: z.string({ error: "8 dígitos" }).length(8, "8 dígitos"),
    mobilePhone: z.string({ error: "9 dígitos" }).min(9, "9 dígitos"),
    email: z.string({ error: "Inválido" }).email("Inválido"),
});

export const NOT_APPLICABLE_REASONS = [
    "Fallecido(a)",
    "No ejerce la patria potestad",
    "Familia monoparental",
    "Prefiero explicarlo en secretaría",
] as const;

export type ParentKey = "mother" | "father" | "tutor";

const block = z.preprocess((value) => value ?? {}, parentBlockSchema);

export const parentsSchema = z
    .object({
        mother: block,
        father: block,
        tutor: block,
    })
    .superRefine((parents, ctx) => {
        const requireFields = (key: ParentKey) => {
            const result = requiredParentSchema.safeParse(parents[key]);
            if (result.success) return;
            for (const issue of result.error.issues) {
                ctx.addIssue({ code: "custom", path: [key, ...issue.path], message: issue.message });
            }
        };
        for (const key of ["mother", "father"] as const) {
            const parent = parents[key];
            if (parent.notApplicable) {
                if (!NOT_APPLICABLE_REASONS.includes(parent.notApplicableReason as (typeof NOT_APPLICABLE_REASONS)[number])) {
                    ctx.addIssue({ code: "custom", path: [key, "notApplicableReason"], message: "Seleccione el motivo" });
                }
            } else {
                requireFields(key);
            }
        }
        if (needsTutor(parents)) requireFields("tutor");
    });

export type ParentsData = z.infer<typeof parentsSchema>;

// Si madre y padre marcaron "No aplica", se pide un tutor(a) legal.
export function needsTutor(parents: { mother?: ParentData; father?: ParentData } | undefined): boolean {
    return Boolean(parents?.mother?.notApplicable && parents?.father?.notApplicable);
}

// Bloques cuyos datos cuentan: los que no marcaron "No aplica", y el tutor(a) solo si hace falta.
export function activeParents(parents: Partial<ParentsData> | undefined): ParentKey[] {
    const keys: ParentKey[] = [];
    if (!parents?.mother?.notApplicable) keys.push("mother");
    if (!parents?.father?.notApplicable) keys.push("father");
    if (needsTutor(parents)) keys.push("tutor");
    return keys;
}

// Point 5: Personal Data
export const personalDataSchema = z.object({
    // 5.1 Embarazo
    pregnancyDifficulty: z.string().optional(),
    birthType: optionalChoice(["Cesárea", "Parto Natural"]),
    bloodType: z.string().optional(),

    // 5.2 Hitos (Meses)
    ageSat: z.string().optional(),
    ageCrawled: z.string().optional(),
    ageStood: z.string().optional(),
    ageWalked: z.string().optional(),
    ageFirstWords: z.string().optional(),
    ageFluentSpeech: z.string().optional(),

    // 5.3 Habitos
    sleepTime: z.string().optional(),
    wakeTime: z.string().optional(),
    napTime: optionalChoice(["Mañana", "Tarde", "No duerme"]),
    napDuration: z.string().optional(),
    diaperDay: z.boolean().default(false),
    diaperNight: z.boolean().default(false),
    diseases: z.string().optional(),
    accidents: z.string().optional(),

    // 5.4 Adicional
    specialistReport: optionalChoice(["Si", "No"]),
    therapy: optionalChoice(["Si", "No"]),
    therapyType: z.string().optional(),
});

export const signatureSchema = z.object({
    motherSignature: z.string().optional(),
    fatherSignature: z.string().optional(),
    tutorSignature: z.string().optional(),
});

// Autorizaciones del paso 5. "privacy" siempre es obligatoria; "sensitive" solo si
// se entregaron datos de salud y desarrollo o la religión (se revisa en inscriptionSchema).
export const consentsSchema = z.preprocess(
    (value) => value ?? {},
    z
        .object({
            privacy: z.boolean().optional(),
            sensitive: z.boolean().optional(),
            photos: z.boolean().optional(),
            marketing: z.boolean().optional(),
        })
        .superRefine((consents, ctx) => {
            if (!consents.privacy) {
                ctx.addIssue({ code: "custom", path: ["privacy"], message: "Debes aceptar la Política de privacidad para enviar la ficha" });
            }
        }),
);

export const inscriptionSchema = z
    .object({
        sede: z.enum(SEDE_IDS, { error: "Seleccione la sede" }),
        student: studentSchema,
        important: importantInfoSchema,
        parents: parentsSchema,
        personal: personalDataSchema,
        signatures: signatureSchema,
        consents: consentsSchema,
    })
    .superRefine((data, ctx) => {
        if (hasSensitiveData(data) && !data.consents.sensitive) {
            ctx.addIssue({
                code: "custom",
                path: ["consents", "sensitive"],
                message: "Como entregaste datos de salud, desarrollo o religión, necesitamos esta autorización",
            });
        }
    });

export type InscriptionData = z.infer<typeof inscriptionSchema>;

// Un dato cuenta como entregado solo si la familia escribió o eligió algo: texto no vacío,
// una opción elegida o una casilla marcada. Vacío, null, undefined y false no cuentan
// (las casillas de pañal sin marcar llegan como false).
function filled(value: unknown): boolean {
    if (typeof value === "string") return value.trim() !== "";
    return value === true;
}

// ¿Se llenó algún dato del paso 4 (Desarrollo y salud) o la religión de algún bloque que aplica?
// La usan el formulario (paso 5) y la validación de la ruta API.
export function hasSensitiveData(data: Pick<Partial<InscriptionData>, "personal" | "parents">): boolean {
    const health = Object.values(data.personal ?? {}).some(filled);
    const religion = activeParents(data.parents).some((key) => filled(data.parents?.[key]?.religion));
    return health || religion;
}
