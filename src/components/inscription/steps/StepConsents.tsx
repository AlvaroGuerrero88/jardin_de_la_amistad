"use client";

import { useFormContext, useFormState } from "react-hook-form";
import { InscriptionData, hasSensitiveData } from "@/lib/schemas/inscriptionSchema";
import { CONSENT_KEYS, CONSENT_TEXTS, PRIVACY_PATH, privacyNotice, type ConsentKey } from "@/lib/inscription";

// Aviso de privacidad y autorizaciones, al final del paso 5 (antes de "Finalizar").
export function StepConsents() {
    // Sin esto, React Compiler memoriza el formulario y los mensajes de error no aparecen.
    "use no memo";

    const { register, control, getValues } = useFormContext<InscriptionData>();
    const { errors } = useFormState({ control });
    const sensitiveRequired = hasSensitiveData(getValues());

    const required: Record<ConsentKey, boolean> = {
        privacy: true,
        sensitive: sensitiveRequired,
        photos: false,
        marketing: false,
    };

    return (
        <section aria-labelledby="consents-title" className="mt-10 space-y-5 border-t border-gray-100 pt-8">
            <h3 id="consents-title" className="text-xl font-bold text-gray-800">Privacidad y autorizaciones</h3>
            <p className="bg-gray-50 border border-gray-200 p-4 rounded-lg text-gray-700 text-sm leading-relaxed">
                {privacyNotice(getValues("sede"))}{" "}
                <a href={PRIVACY_PATH} target="_blank" rel="noopener noreferrer" className="font-medium text-orange-800 underline">
                    Lee la Política de privacidad completa.
                </a>
            </p>

            <div className="space-y-4">
                {CONSENT_KEYS.map((key) => {
                    const error = errors.consents?.[key]?.message;
                    return (
                        <div key={key} className="space-y-1">
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    {...register(`consents.${key}`)}
                                    aria-invalid={error ? true : undefined}
                                    className="mt-0.5 w-5 h-5 flex-shrink-0 accent-orange-700"
                                />
                                <span className="text-sm text-gray-800">
                                    {CONSENT_TEXTS[key]}{" "}
                                    <span className={required[key] ? "font-bold text-orange-800" : "text-gray-500"}>
                                        ({required[key] ? "obligatoria" : "opcional"})
                                    </span>
                                </span>
                            </label>
                            {error && <p className="pl-8 text-red-600 text-sm font-medium">{error}</p>}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
