import nodemailer from "nodemailer";
import { inscriptionSchema, type InscriptionData, type ParentData } from "@/lib/schemas/inscriptionSchema";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 4 * 1024 * 1024;

const DEFAULT_RECIPIENTS = [
    "secretaria@jardindelaamistad.edu.pe",
    "jamistad91@hotmail.com",
    "palomitasdeljardindelaamistad@gmail.com",
    "nidojardindelaamistad@gmail.com",
];

// ---------- Origen permitido ----------

const ALLOWED_ORIGINS = new Set(["https://www.jardindelaamistad.edu.pe"]);

// Vercel define estas variables solo con el dominio de este proyecto y de este despliegue.
for (const host of [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL, process.env.VERCEL_PROJECT_PRODUCTION_URL]) {
    if (host) ALLOWED_ORIGINS.add(`https://${host}`);
}

function isAllowedOrigin(origin: string | null): boolean {
    if (!origin) return false;
    if (ALLOWED_ORIGINS.has(origin)) return true;
    try {
        const url = new URL(origin);
        return url.hostname === "localhost" || url.hostname === "127.0.0.1";
    } catch {
        return false;
    }
}

// ---------- Límite de envíos por IP (en memoria, por instancia) ----------

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
    if (recent.length >= RATE_LIMIT) {
        hits.set(ip, recent);
        return true;
    }
    recent.push(now);
    hits.set(ip, recent);
    // Limpieza para que el mapa no crezca sin fin.
    if (hits.size > 1000) {
        for (const [key, times] of hits) {
            if (times.every((t) => now - t >= RATE_WINDOW_MS)) hits.delete(key);
        }
    }
    return false;
}

function clientIp(req: Request): string {
    const forwarded = req.headers.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0].trim();
    return req.headers.get("x-real-ip") ?? "desconocida";
}

// ---------- HTML del correo ----------

function escapeHtml(value: unknown): string {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

type Row = [label: string, value: string | boolean | undefined | null];

function display(value: Row[1]): string {
    if (typeof value === "boolean") return value ? "Sí" : "No";
    const text = (value ?? "").toString().trim();
    return text || "—";
}

function section(title: string, rows: Row[]): string {
    const body = rows
        .map(
            ([label, value]) =>
                `<tr><td style="padding:6px 10px;border-bottom:1px solid #eee;color:#555;width:40%;vertical-align:top">${escapeHtml(label)}</td>` +
                `<td style="padding:6px 10px;border-bottom:1px solid #eee;color:#111;vertical-align:top">${escapeHtml(display(value))}</td></tr>`,
        )
        .join("");
    return (
        `<h2 style="font-size:16px;color:#E65100;margin:24px 0 8px;border-left:4px solid #E65100;padding-left:8px">${escapeHtml(title)}</h2>` +
        `<table style="width:100%;border-collapse:collapse;font-size:14px">${body}</table>`
    );
}

function parentRows(p: ParentData): Row[] {
    return [
        ["Apellidos y nombres", p.fullName],
        ["Parentesco", p.relationship],
        ["Fecha de nacimiento", p.birthDate],
        ["Edad", p.age],
        ["DNI", p.dni],
        ["Estado civil", p.civilStatus],
        ["Nacionalidad", p.nationality],
        ["Distrito", p.district],
        ["Dirección", p.address],
        ["Profesión", p.profession],
        ["Grado de estudios", p.educationLevel],
        ["Cargo", p.jobTitle],
        ["Centro de trabajo", p.workCenter],
        ["Teléfono de trabajo", p.workPhone],
        ["Celular", p.mobilePhone],
        ["Email", p.email],
        ["Idiomas", p.languages],
        ["Religión", p.religion],
    ];
}

function hasSecondGuardian(g?: ParentData): g is ParentData {
    if (!g) return false;
    return Object.values(g).some((v) => typeof v === "string" && v.trim() !== "");
}

function buildHtml(d: InscriptionData): string {
    const { student: s, important: i, personal: p } = d;
    const parts = [
        `<h1 style="font-size:20px;color:#333;margin:0 0 4px">Nueva ficha de inscripción 2027</h1>`,
        `<p style="color:#666;margin:0 0 8px;font-size:14px">Enviada desde la web. La ficha completa con firmas va adjunta en PDF.</p>`,
        section("Alumno", [
            ["Apellidos", s.lastName],
            ["Nombres", s.firstName],
            ["Fecha de nacimiento", s.birthDate],
            ["Edad", s.age],
            ["N° de hermanos", s.siblings],
            ["Sexo", s.sex],
            ["Dirección", s.address],
            ["DNI", s.dni],
            ["Teléfono fijo", s.fixedPhone],
            ["Seguro médico", s.insurance],
        ]),
        section("Información importante", [
            ["¿Asistió a Estimulación / Cuna / Nido?", i.attendedPrevious],
            ["Nombre del centro", i.previousCenterName],
            ["¿Cómo se enteró?", i.howFound],
            ["¿Por qué eligió el Nido?", i.whyChose],
            ["Contacto de emergencia", i.emergencyContact.name],
            ["Teléfono de emergencia", i.emergencyContact.phone],
            ["Responsable de pagos", i.paymentResponsible],
        ]),
        section("Apoderado principal", parentRows(d.guardian1)),
    ];
    if (hasSecondGuardian(d.guardian2)) {
        parts.push(section("Segundo apoderado", parentRows(d.guardian2)));
    }
    parts.push(
        section("Desarrollo y salud", [
            ["Dificultades en embarazo/parto", p.pregnancyDifficulty],
            ["Tipo de parto", p.birthType],
            ["Tipo de sangre", p.bloodType],
            ["Se sentó (meses)", p.ageSat],
            ["Gateó (meses)", p.ageCrawled],
            ["Se paró (meses)", p.ageStood],
            ["Caminó (meses)", p.ageWalked],
            ["Primeras palabras (meses)", p.ageFirstWords],
            ["Habló con fluidez (meses)", p.ageFluentSpeech],
            ["Hora de dormir", p.sleepTime],
            ["Hora de despertar", p.wakeTime],
            ["Siesta", p.napTime],
            ["Duración de la siesta", p.napDuration],
            ["Usa pañal de día", p.diaperDay],
            ["Usa pañal de noche", p.diaperNight],
            ["Enfermedades", p.diseases],
            ["Accidentes", p.accidents],
            ["Informe de especialista", p.specialistReport],
            ["Terapia", p.therapy],
            ["Tipo de terapia", p.therapyType],
        ]),
    );
    return `<!DOCTYPE html><html lang="es"><body style="font-family:Arial,Helvetica,sans-serif;max-width:680px;margin:0 auto;padding:16px">${parts.join("")}</body></html>`;
}

// Texto para cabeceras y nombre de archivo: sin saltos de línea.
function oneLine(value: string | undefined): string {
    return (value ?? "").replace(/[\r\n]+/g, " ").trim();
}

function fileSafe(value: string): string {
    const clean = value
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .replace(/[^A-Za-z0-9]+/g, "_")
        .replace(/^_+|_+$/g, "");
    return clean || "Alumno";
}

// ---------- Ruta ----------

function jsonError(status: number, error: string) {
    return Response.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
    if (!isAllowedOrigin(req.headers.get("origin"))) {
        return jsonError(403, "Origen no permitido");
    }

    const declaredLength = Number(req.headers.get("content-length") ?? 0);
    if (declaredLength > MAX_BODY_BYTES) {
        return jsonError(413, "La ficha es demasiado grande");
    }

    if (isRateLimited(clientIp(req))) {
        return jsonError(429, "Demasiados envíos. Intenta de nuevo en unos minutos.");
    }

    let raw: string;
    try {
        raw = await req.text();
    } catch {
        return jsonError(400, "Solicitud inválida");
    }
    if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
        return jsonError(413, "La ficha es demasiado grande");
    }

    let body: unknown;
    try {
        body = JSON.parse(raw);
    } catch {
        return jsonError(400, "Solicitud inválida");
    }

    const { data, pdfBase64 } = (body ?? {}) as { data?: unknown; pdfBase64?: unknown };

    const parsed = inscriptionSchema.safeParse(data);
    if (!parsed.success) {
        return jsonError(400, "Datos de la ficha incompletos o inválidos");
    }

    if (typeof pdfBase64 !== "string" || pdfBase64.length === 0) {
        return jsonError(400, "Falta el PDF");
    }
    const pdf = Buffer.from(pdfBase64, "base64");
    if (pdf.subarray(0, 4).toString("latin1") !== "%PDF") {
        return jsonError(400, "PDF inválido");
    }

    const ficha = parsed.data;
    const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, FICHA_TO } = process.env;

    try {
        if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
            throw new Error("Faltan variables SMTP_HOST, SMTP_USER o SMTP_PASS");
        }

        const port = Number(SMTP_PORT) || 465;
        const transporter = nodemailer.createTransport({
            host: SMTP_HOST,
            port,
            secure: port === 465,
            auth: { user: SMTP_USER, pass: SMTP_PASS },
        });

        const recipients = (FICHA_TO ?? "")
            .split(",")
            .map((e) => e.trim())
            .filter(Boolean);

        const lastName = oneLine(ficha.student.lastName);
        const firstName = oneLine(ficha.student.firstName);
        const age = oneLine(ficha.student.age) || "?";

        await transporter.sendMail({
            from: MAIL_FROM || SMTP_USER,
            to: recipients.length > 0 ? recipients : DEFAULT_RECIPIENTS,
            replyTo: ficha.guardian1.email,
            subject: `Nueva ficha de inscripción 2027 – ${lastName}, ${firstName} (${age} años)`,
            html: buildHtml(ficha),
            attachments: [
                {
                    filename: `Ficha_Matricula_2027_${fileSafe(lastName)}.pdf`,
                    content: pdf,
                    contentType: "application/pdf",
                },
            ],
        });

        return Response.json({ ok: true });
    } catch (err) {
        console.error("[api/ficha] Error al enviar la ficha:", err);
        return jsonError(500, "No pudimos enviar la ficha");
    }
}
