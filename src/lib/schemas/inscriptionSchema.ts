import { z } from "zod";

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

export const parentSchema = z.object({
    fullName: z.string().min(5, "Obligatorio"),
    relationship: z.string().min(1, "Seleccione parentesco"),
    birthDate: z.string().optional(),
    age: z.string().optional(),
    dni: z.string().length(8, "8 dígitos"),
    civilStatus: z.string().optional(),
    nationality: z.string().optional(),
    district: z.string().optional(),
    address: z.string().optional(),
    profession: z.string().optional(),
    educationLevel: z.string().optional(), // Grado de estudios
    jobTitle: z.string().optional(), // Cargo
    workCenter: z.string().optional(),
    workPhone: z.string().optional(), // There was workPhone in previous but Celular is main
    mobilePhone: z.string().min(9, "9 dígitos"), // Celular
    email: z.string().email("Inválido"),
    languages: z.string().optional(),
    religion: z.string().optional(),
});

// Segundo apoderado: todo es opcional. Solo se revisa el formato de lo que se llegue a escribir.
export const optionalParentSchema = parentSchema.extend({
    fullName: z.string().optional(),
    relationship: z.string().optional(),
    dni: z.string().length(8, "8 dígitos").or(z.literal("")).optional(),
    mobilePhone: z.string().min(9, "9 dígitos").or(z.literal("")).optional(),
    email: z.string().email("Inválido").or(z.literal("")).optional(),
});

export type ParentData = z.infer<typeof optionalParentSchema>;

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
    guardian1Signature: z.string().optional(),
    guardian2Signature: z.string().optional(),
});

export const inscriptionSchema = z.object({
    student: studentSchema,
    important: importantInfoSchema,
    guardian1: parentSchema,
    guardian2: optionalParentSchema.optional(),
    personal: personalDataSchema,
    signatures: signatureSchema,
});

export type InscriptionData = z.infer<typeof inscriptionSchema>;
