"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, FormProvider, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { inscriptionSchema, InscriptionData } from "@/lib/schemas/inscriptionSchema";
import { autosaveInTab, clearDraft, loadDraft, saveOnDevice } from "@/lib/inscriptionDraft";
import { WhatsAppCTA } from "@/components/WhatsAppProvider";
import { messageForPage } from "@/lib/whatsapp";
import { StepStudentData } from "@/components/inscription/steps/StepStudentData";
import { StepImportantInfo } from "@/components/inscription/steps/StepImportantInfo";
import { StepParentData } from "@/components/inscription/steps/StepParentData";
import { StepStudentPersonalData } from "@/components/inscription/steps/StepStudentPersonalData";
import { StepSignatures } from "@/components/inscription/steps/StepSignatures";
import { StepFinalize } from "@/components/inscription/steps/StepFinalize";
import { Button } from "@/components/ui/button";
import { Check, ChevronRight, ChevronLeft, Save } from "lucide-react";

const steps: { id: number; title: string; short: string; fields: FieldPath<InscriptionData>[] }[] = [
    { id: 1, title: "Datos del alumno", short: "Alumno", fields: ["student"] },
    { id: 2, title: "Información importante", short: "Importante", fields: ["important"] },
    { id: 3, title: "Apoderados", short: "Apoderados", fields: ["guardian1", "guardian2"] },
    { id: 4, title: "Desarrollo y salud", short: "Salud", fields: ["personal"] },
    { id: 5, title: "Firmas", short: "Firmas", fields: [] },
];

const SIGNATURES_STEP = 5;
const FINAL_STEP = steps.length + 1;

export function InscriptionWizard() {
    // React Compiler memoriza el objeto de react-hook-form y rompe sus actualizaciones.
    "use no memo";

    const [currentStep, setCurrentStep] = useState(1);
    const [hasErrors, setHasErrors] = useState(false);
    const [unsignedWarning, setUnsignedWarning] = useState(false);
    const [notice, setNotice] = useState("");
    const [hasDraft, setHasDraft] = useState(false);
    const [showSecondGuardian, setShowSecondGuardian] = useState(false);
    const [confirmClear, setConfirmClear] = useState(false);
    const topRef = useRef<HTMLDivElement>(null);
    const currentStepRef = useRef(1);

    const methods = useForm<InscriptionData>({
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        resolver: zodResolver(inscriptionSchema) as any,
        mode: "onBlur",
    });

    // Recuperar el borrador al abrir la ficha. Las firmas no se guardan, así que
    // como máximo se vuelve al paso de firmas.
    useEffect(() => {
        const timer = window.setTimeout(() => {
            const saved = loadDraft();
            if (!saved) return;
            methods.reset(saved.draft.data as InscriptionData);
            setShowSecondGuardian(Object.values(saved.draft.data.guardian2 ?? {}).some(Boolean));
            const step = Math.min(Math.max(Number(saved.draft.step) || 1, 1), SIGNATURES_STEP);
            currentStepRef.current = step;
            setCurrentStep(step);
            setHasDraft(saved.onDevice);
            setNotice("Recuperamos lo que habías llenado.");
        }, 0);
        return () => window.clearTimeout(timer);
    }, [methods]);

    useEffect(() => {
        const subscription = methods.watch((values) => {
            autosaveInTab(currentStepRef.current, methods.getValues());
            setHasErrors(false);
            if (values.signatures?.guardian1Signature) setUnsignedWarning(false);
        });
        return () => subscription.unsubscribe();
    }, [methods]);

    const goTo = (step: number) => {
        currentStepRef.current = step;
        setCurrentStep(step);
        setHasErrors(false);
        setUnsignedWarning(false);
        setNotice("");
        autosaveInTab(step, methods.getValues());
        window.requestAnimationFrame(() => topRef.current?.scrollIntoView({ block: "start" }));
    };

    const nextStep = async () => {
        const step = steps.find((s) => s.id === currentStep);
        if (!step) return;

        const valid = step.fields.length === 0 || (await methods.trigger(step.fields, { shouldFocus: true }));
        if (!valid) {
            setHasErrors(true);
            return;
        }

        if (currentStep === SIGNATURES_STEP && !unsignedWarning) {
            if (!methods.getValues("signatures.guardian1Signature")) {
                setUnsignedWarning(true);
                return;
            }
        }

        goTo(currentStep + 1);
    };

    const saveProgress = () => {
        const saved = saveOnDevice(currentStep, methods.getValues());
        if (saved) setHasDraft(true);
        setNotice(
            saved
                ? "Progreso guardado en este dispositivo por 30 días, sin las firmas. Si lo usan otras personas, bórralo al terminar."
                : "Este navegador no permite guardar. No cierres la página hasta terminar."
        );
    };

    const removeDraft = () => {
        clearDraft();
        setHasDraft(false);
        setConfirmClear(false);
        setNotice("Borramos la copia guardada en este dispositivo. Lo que ves en pantalla sigue aquí hasta que cierres la página.");
    };

    const isFinal = currentStep === FINAL_STEP;
    const title = steps.find((s) => s.id === currentStep)?.title;

    return (
        <FormProvider {...methods}>
            <div ref={topRef} className="scroll-mt-24 bg-white rounded-3xl shadow-xl border border-orange-100 overflow-hidden flex flex-col">
                {/* Avance: compacto en celular, detallado en pantallas grandes */}
                <div className="bg-orange-50 px-5 py-4 md:p-6 border-b border-orange-100">
                    <div className="md:hidden">
                        <p className="text-sm font-bold text-orange-800 mb-2">
                            {isFinal ? "Ficha completa" : `Paso ${currentStep} de ${steps.length}`}
                        </p>
                        <div className="flex gap-1.5" aria-hidden="true">
                            {steps.map((step) => (
                                <div
                                    key={step.id}
                                    className={`h-2 flex-1 rounded-full ${currentStep > step.id ? "bg-green-600" : currentStep === step.id ? "bg-orange-500" : "bg-orange-200"}`}
                                />
                            ))}
                        </div>
                    </div>
                    <ol className="hidden md:flex items-center justify-between">
                        {steps.map((step, index) => (
                            <li key={step.id} className="flex items-center" aria-current={currentStep === step.id ? "step" : undefined}>
                                <span
                                    className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${currentStep > step.id ? "bg-green-600 text-white" : currentStep === step.id ? "bg-orange-700 text-white" : "bg-orange-200 text-orange-900"}`}
                                >
                                    {currentStep > step.id ? <Check className="w-6 h-6" aria-label="Completado" /> : step.id}
                                </span>
                                <span className={`ml-2 text-sm font-bold ${currentStep === step.id ? "text-orange-800" : "text-gray-600"}`}>
                                    {step.short}
                                </span>
                                {index < steps.length - 1 && (
                                    <span className={`w-3 lg:w-12 h-1 mx-2 rounded-full ${currentStep > step.id ? "bg-green-600" : "bg-orange-200"}`} />
                                )}
                            </li>
                        ))}
                    </ol>
                </div>

                {/* Contenido */}
                <div className="flex-grow p-5 md:p-8">
                    {title && <h2 className="text-2xl font-bold text-gray-800 mb-6">{title}</h2>}

                    <div className="py-2">
                        {currentStep === 1 && <StepStudentData />}
                        {currentStep === 2 && <StepImportantInfo />}
                        {currentStep === 3 && (
                            <div className="space-y-10">
                                <StepParentData type="guardian1" title="Apoderado principal" />
                                {showSecondGuardian ? (
                                    <StepParentData type="guardian2" title="Segundo apoderado" />
                                ) : (
                                    <Button type="button" variant="outline" onClick={() => setShowSecondGuardian(true)} className="w-full h-auto min-h-12 py-3 whitespace-normal border-gray-300 text-gray-700 rounded-full">
                                        Agregar segundo apoderado (opcional)
                                    </Button>
                                )}
                            </div>
                        )}
                        {currentStep === 4 && <StepStudentPersonalData />}
                        {currentStep === SIGNATURES_STEP && <StepSignatures />}
                        {isFinal && <StepFinalize />}
                    </div>
                </div>

                {/* Acciones */}
                <div className="bg-gray-50 p-5 md:p-6 border-t border-gray-100 space-y-4">
                    <div role="status" className="space-y-3 empty:hidden">
                        {hasErrors && (
                            <p className="rounded-xl bg-red-50 text-red-800 px-4 py-3 text-sm font-medium">
                                Faltan datos o hay alguno por corregir. Revisa los campos marcados en rojo.
                            </p>
                        )}
                        {unsignedWarning && (
                            <p className="rounded-xl bg-yellow-100 text-yellow-900 px-4 py-3 text-sm font-medium">
                                Falta la firma del apoderado principal. Puedes firmar arriba o continuar y firmar a mano la ficha impresa.
                            </p>
                        )}
                        {notice && <p className="rounded-xl bg-green-50 text-green-900 px-4 py-3 text-sm font-medium">{notice}</p>}
                    </div>

                    <div className="flex flex-col gap-3 md:flex-row-reverse md:items-center md:justify-between">
                        {!isFinal && (
                            <Button
                                type="button"
                                onClick={nextStep}
                                className="w-full md:w-auto h-13 bg-orange-700 hover:bg-orange-800 text-white text-base font-bold px-8 rounded-full"
                            >
                                {unsignedWarning ? "Continuar así" : currentStep === SIGNATURES_STEP ? "Finalizar" : "Siguiente"}
                                <ChevronRight className="w-5 h-5 ml-2" aria-hidden="true" />
                            </Button>
                        )}
                        {!isFinal && (
                            <Button type="button" variant="ghost" onClick={saveProgress} className="w-full md:w-auto h-12 text-orange-800 hover:bg-orange-50 rounded-full">
                                <Save className="w-4 h-4 mr-2" aria-hidden="true" /> Guardar progreso
                            </Button>
                        )}
                        {currentStep > 1 && (
                            <Button type="button" variant="outline" onClick={() => goTo(currentStep - 1)} className="w-full md:w-auto h-12 border-gray-300 text-gray-700 rounded-full">
                                <ChevronLeft className="w-4 h-4 mr-2" aria-hidden="true" /> {isFinal ? "Volver y corregir" : "Anterior"}
                            </Button>
                        )}
                    </div>

                    {hasDraft && (
                        <div className="text-center text-sm">
                            {confirmClear ? (
                                <div className="flex flex-wrap items-center justify-center gap-x-4">
                                    <span className="text-gray-700">¿Borrar la copia guardada?</span>
                                    <button type="button" onClick={removeDraft} className="min-h-11 px-2 font-bold text-red-700 underline">Sí, borrar</button>
                                    <button type="button" onClick={() => setConfirmClear(false)} className="min-h-11 px-2 font-bold text-gray-700 underline">Cancelar</button>
                                </div>
                            ) : (
                                <button type="button" onClick={() => setConfirmClear(true)} className="min-h-11 px-2 text-gray-700 underline">
                                    Borrar datos guardados en este dispositivo
                                </button>
                            )}
                        </div>
                    )}

                    <div className="flex flex-col items-center gap-1 text-sm text-gray-600">
                        <span>¿Dudas con la ficha?</span>
                        <WhatsAppCTA message={messageForPage("/ficha-inscripcion")} className="min-h-11 bg-transparent px-2 py-0 text-base text-whatsapp underline hover:bg-transparent">
                            Escríbenos por WhatsApp
                        </WhatsAppCTA>
                    </div>
                </div>
            </div>
        </FormProvider>
    );
}
