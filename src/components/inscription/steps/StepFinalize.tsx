"use client";

import { useFormContext } from "react-hook-form";
import { PDFDownloadLink, pdf } from "@react-pdf/renderer";
import { InscriptionPDF } from "../PDFDocument";
import { InscriptionData } from "@/lib/schemas/inscriptionSchema";
import { Button } from "@/components/ui/button";
import { Download, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { whatsappLink } from "@/lib/whatsapp";
import { cleanInscription } from "@/lib/inscription";

type SendStatus = "sending" | "sent" | "error";

function blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const result = String(reader.result ?? "");
            resolve(result.slice(result.indexOf(",") + 1));
        };
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(blob);
    });
}

async function sendFicha(data: InscriptionData, sentAt: Date): Promise<void> {
    const blob = await pdf(<InscriptionPDF data={data} sentAt={sentAt} />).toBlob();
    const pdfBase64 = await blobToBase64(blob);
    const res = await fetch("/api/ficha", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data, pdfBase64 }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

const WHATSAPP_HELP = whatsappLink("Hola, completé la Ficha de Inscripción 2027 en la web pero no se pudo enviar.");

export function StepFinalize() {
    const { getValues } = useFormContext<InscriptionData>();
    // Se leen los datos al montar para capturar las firmas y todos los campos.
    // Se quitan los datos de los bloques que marcaron "No aplica".
    const [data] = useState<InscriptionData>(() => cleanInscription(getValues()));
    const [sentAt] = useState(() => new Date());
    const [status, setStatus] = useState<SendStatus>("sending");
    const sentRef = useRef(false);

    const send = useCallback(
        () =>
            sendFicha(data, sentAt).then(
                () => setStatus("sent"),
                (err) => {
                    console.error("No se pudo enviar la ficha:", err);
                    setStatus("error");
                },
            ),
        [data, sentAt],
    );

    // Un solo envío por montaje (el ref evita el doble envío del modo estricto).
    useEffect(() => {
        if (sentRef.current) return;
        sentRef.current = true;
        send();
    }, [send]);

    const retry = () => {
        setStatus("sending");
        send();
    };

    return (
        <div className="text-center space-y-6 animate-in zoom-in duration-500 py-4">
            <div className="flex justify-center">
                <CheckCircle className="w-20 h-20 text-green-600" aria-hidden="true" />
            </div>

            <div className="space-y-4">
                <h2 className="text-3xl font-bold text-gray-800">¡Ficha completada!</h2>
                <p className="text-gray-600 max-w-md mx-auto">
                    Tu ficha de matrícula se envía automáticamente al jardín. Puedes descargar tu copia en PDF para guardarla.
                </p>
            </div>

            <div role="status" aria-live="polite" className="max-w-md mx-auto">
                {status === "sending" && (
                    <p className="flex items-center justify-center gap-2 rounded-xl bg-gray-100 text-gray-700 px-4 py-3 text-sm font-medium">
                        <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                        Enviando tu ficha al jardín...
                    </p>
                )}
                {status === "sent" && (
                    <p className="rounded-xl bg-green-50 text-green-800 px-4 py-3 text-sm font-medium">
                        ✓ Recibimos tu ficha. Secretaría se comunicará contigo.
                    </p>
                )}
                {status === "error" && (
                    <div className="rounded-xl bg-red-50 text-red-800 px-4 py-3 text-sm space-y-3">
                        <p className="flex items-center justify-center gap-2 font-medium">
                            <AlertCircle className="w-5 h-5" aria-hidden="true" />
                            No pudimos enviar la ficha
                        </p>
                        <Button type="button" variant="outline" onClick={retry} className="rounded-full border-red-300 text-red-800">
                            Reintentar
                        </Button>
                        <p>
                            Si el problema continúa, descarga tu ficha y{" "}
                            <a href={WHATSAPP_HELP} target="_blank" rel="noopener noreferrer" className="underline font-medium">
                                escríbenos por WhatsApp
                            </a>
                            .
                        </p>
                    </div>
                )}
            </div>

            <div className="flex justify-center pt-4">
                <PDFDownloadLink
                    document={<InscriptionPDF data={data} sentAt={sentAt} />}
                    fileName={`Ficha_Matricula_2027_${data.student.lastName}.pdf`}
                    className="bg-orange-700 hover:bg-orange-800 text-white font-bold py-4 px-8 rounded-full flex items-center shadow-lg transform active:scale-95 transition-all"
                >
                    {({ loading }) =>
                        loading ? (
                            "Generando PDF..."
                        ) : (
                            <>
                                <Download className="w-6 h-6 mr-2" />
                                Descargar Ficha PDF
                            </>
                        )
                    }
                </PDFDownloadLink>
            </div>

            <p className="text-sm text-gray-600 mt-8">
                Si tienes problemas con la descarga, por favor intenta nuevamente o contacta con nosotros.
            </p>
        </div>
    );
}
