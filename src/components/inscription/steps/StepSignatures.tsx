"use client";

import { useEffect, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";
import SignatureCanvas from "react-signature-canvas";
import { Eraser } from "lucide-react";
import { InscriptionData } from "@/lib/schemas/inscriptionSchema";

type SignatureField = "signatures.guardian1Signature" | "signatures.guardian2Signature";

// Dibuja la firma guardada centrada y sin deformarla.
function drawSaved(pad: SignatureCanvas, dataUrl: string) {
    const image = new window.Image();
    image.onload = () => {
        const canvas = pad.getCanvas();
        const context = canvas.getContext("2d");
        if (!context) return;
        const width = canvas.offsetWidth;
        const height = canvas.offsetHeight;
        const ratio = Math.max(window.devicePixelRatio || 1, 1);
        const scale = Math.min(1 / ratio, (width * 0.9) / image.width, (height * 0.9) / image.height);
        const w = image.width * scale;
        const h = image.height * scale;
        context.drawImage(image, (width - w) / 2, (height - h) / 2, w, h);
    };
    image.src = dataUrl;
}

function SignatureBox({ field, label }: { field: SignatureField; label: string }) {
    const { setValue, getValues } = useFormContext<InscriptionData>();
    const boxRef = useRef<HTMLDivElement>(null);
    const padRef = useRef<SignatureCanvas>(null);
    const [boxWidth, setBoxWidth] = useState(0);
    const [signed, setSigned] = useState(() => Boolean(getValues(field)));

    // Solo se rehace el lienzo si cambia el ancho (por ejemplo, al girar el celular),
    // no cuando se esconde la barra del navegador.
    useEffect(() => {
        const box = boxRef.current;
        if (!box) return;
        const observer = new ResizeObserver(() => setBoxWidth(box.clientWidth));
        observer.observe(box);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const saved = getValues(field);
        if (boxWidth && saved && padRef.current) drawSaved(padRef.current, saved);
    }, [boxWidth, field, getValues]);

    const store = () => {
        const pad = padRef.current;
        if (!pad) return;
        setValue(field, pad.getTrimmedCanvas().toDataURL("image/png"));
        setSigned(true);
    };

    const clear = () => {
        padRef.current?.clear();
        setValue(field, "");
        setSigned(false);
    };

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-gray-700 min-w-0 break-words">{label}</span>
                <button type="button" onClick={clear} aria-label={`Borrar ${label}`} className="min-h-11 px-2 text-sm text-red-700 flex flex-shrink-0 items-center hover:underline">
                    <Eraser className="w-4 h-4 mr-1" aria-hidden="true" /> Borrar
                </button>
            </div>
            <div ref={boxRef} className="border-2 border-dashed border-gray-400 rounded-xl bg-white overflow-hidden h-48 relative">
                {boxWidth > 0 && (
                    <SignatureCanvas
                        key={boxWidth}
                        ref={padRef}
                        penColor="black"
                        clearOnResize={false}
                        canvasProps={{ className: "block w-full h-full touch-none", "aria-label": label }}
                        onEnd={store}
                    />
                )}
                {!signed && (
                    <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-gray-400 text-xl font-bold select-none">
                        Firma aquí
                    </div>
                )}
            </div>
        </div>
    );
}

export function StepSignatures() {
    const { getValues } = useFormContext<InscriptionData>();
    const firstName = getValues("guardian1.fullName") || "apoderado principal";
    const secondName = getValues("guardian2.fullName") || "segundo apoderado";

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <p className="bg-blue-50 border border-blue-200 p-4 rounded-lg text-blue-800 text-sm">
                Firma en el recuadro. La firma aparecerá en la ficha de matrícula.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <SignatureBox field="signatures.guardian1Signature" label={`Firma de ${firstName}`} />
                <SignatureBox field="signatures.guardian2Signature" label={`Firma de ${secondName} (opcional)`} />
            </div>
        </div>
    );
}
