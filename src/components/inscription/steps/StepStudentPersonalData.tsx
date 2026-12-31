"use client";

import { useFormContext } from "react-hook-form";
import { InscriptionData } from "@/lib/schemas/inscriptionSchema";

export function StepStudentPersonalData() {
    const { register } = useFormContext<InscriptionData>();

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* 5.1 Embarazo y Parto */}
            <div className="space-y-6 border-b border-gray-100 pb-6">
                <h3 className="text-lg font-bold text-pink-600 flex items-center gap-2">
                    🤰 5.1 Embarazo y Parto
                </h3>

                <div className="space-y-2">
                    <label htmlFor="personal.pregnancyDifficulty" className="text-sm font-medium text-gray-700">¿Presentó alguna dificultad durante el embarazo o parto?</label>
                    <textarea id="personal.pregnancyDifficulty" {...register("personal.pregnancyDifficulty")} className="w-full p-3 border border-gray-300 rounded-md h-20 resize-none" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 block">Tipo de parto</label>
                        <div className="flex flex-wrap gap-x-4">
                            <label className="flex items-center gap-2 min-h-11 cursor-pointer">
                                <input type="radio" value="Cesárea" {...register("personal.birthType")} className="w-5 h-5 text-orange-600" />
                                <span>Cesárea</span>
                            </label>
                            <label className="flex items-center gap-2 min-h-11 cursor-pointer">
                                <input type="radio" value="Parto Natural" {...register("personal.birthType")} className="w-5 h-5 text-orange-600" />
                                <span>Parto Natural</span>
                            </label>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="personal.bloodType" className="text-sm font-medium text-gray-700">Tipo de sangre del niño(a)</label>
                        <select id="personal.bloodType" {...register("personal.bloodType")} className="w-full p-3 border border-gray-300 rounded-md bg-white">
                            <option value="">Seleccione</option>
                            <option value="A+">A+</option>
                            <option value="A−">A−</option>
                            <option value="B+">B+</option>
                            <option value="B−">B−</option>
                            <option value="AB+">AB+</option>
                            <option value="AB−">AB−</option>
                            <option value="O+">O+</option>
                            <option value="O−">O−</option>
                            <option value="No sabe / No responde">No sabe / No responde</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* 5.2 Hitos de Desarrollo */}
            <div className="space-y-6 border-b border-gray-100 pb-6">
                <h3 className="text-lg font-bold text-blue-600 flex items-center gap-2">
                    👶 5.2 A los cuántos meses su niño(a)...
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                        <label htmlFor="personal.ageSat" className="text-sm font-medium text-gray-700">Se sentó:</label>
                        <input id="personal.ageSat" inputMode="numeric" {...register("personal.ageSat")} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Meses" />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="personal.ageCrawled" className="text-sm font-medium text-gray-700">Gateó:</label>
                        <input id="personal.ageCrawled" inputMode="numeric" {...register("personal.ageCrawled")} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Meses" />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="personal.ageStood" className="text-sm font-medium text-gray-700">Se paró:</label>
                        <input id="personal.ageStood" inputMode="numeric" {...register("personal.ageStood")} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Meses" />
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="personal.ageWalked" className="text-sm font-medium text-gray-700">Caminó:</label>
                        <input id="personal.ageWalked" inputMode="numeric" {...register("personal.ageWalked")} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Meses" />
                    </div>
                    <div className="space-y-1 col-span-2">
                        <label htmlFor="personal.ageFirstWords" className="text-sm font-medium text-gray-700">Dijo primeras palabras:</label>
                        <input id="personal.ageFirstWords" {...register("personal.ageFirstWords")} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Meses/Edad" />
                    </div>
                    <div className="space-y-1 col-span-2">
                        <label htmlFor="personal.ageFluentSpeech" className="text-sm font-medium text-gray-700">Habló con fluidez:</label>
                        <input id="personal.ageFluentSpeech" {...register("personal.ageFluentSpeech")} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Meses/Edad" />
                    </div>
                </div>
            </div>

            {/* 5.3 Hábitos y Salud */}
            <div className="space-y-6 border-b border-gray-100 pb-6">
                <h3 className="text-lg font-bold text-green-600 flex items-center gap-2">
                    🛌 5.3 Hábitos y Salud
                </h3>
                <p className="text-sm text-gray-500 italic">* De acuerdo a la edad de su hijo(a)</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label htmlFor="personal.sleepTime" className="text-sm font-medium text-gray-700">Hora dormir noche</label>
                        <input id="personal.sleepTime" type="time" {...register("personal.sleepTime")} className="w-full p-3 border border-gray-300 rounded-md" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="personal.wakeTime" className="text-sm font-medium text-gray-700">Hora despertar mañana</label>
                        <input id="personal.wakeTime" type="time" {...register("personal.wakeTime")} className="w-full p-3 border border-gray-300 rounded-md" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                    <div className="space-y-2">
                        <label htmlFor="personal.napTime" className="text-sm font-medium text-gray-700 block">¿Siesta?</label>
                        <select id="personal.napTime" {...register("personal.napTime")} className="w-full p-3 border border-gray-300 rounded-md bg-white">
                            <option value="">Seleccione</option>
                            <option value="No duerme">No duerme</option>
                            <option value="Mañana">Mañana</option>
                            <option value="Tarde">Tarde</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="personal.napDuration" className="text-sm font-medium text-gray-700">Tiempo de siesta</label>
                        <input id="personal.napDuration" {...register("personal.napDuration")} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Ej: 1 hora" />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700 block">¿Usa pañal?</label>
                    <div className="flex gap-6">
                        <label className="flex items-center gap-2 min-h-11 cursor-pointer">
                            <input type="checkbox" {...register("personal.diaperDay")} className="w-5 h-5 text-orange-600 rounded" />
                            <span>Día</span>
                        </label>
                        <label className="flex items-center gap-2 min-h-11 cursor-pointer">
                            <input type="checkbox" {...register("personal.diaperNight")} className="w-5 h-5 text-orange-600 rounded" />
                            <span>Noche</span>
                        </label>
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="personal.diseases" className="text-sm font-medium text-gray-700">Enfermedades</label>
                    <textarea id="personal.diseases" {...register("personal.diseases")} className="w-full p-3 border border-gray-300 rounded-md h-16 resize-none" placeholder="Alergias, asma, etc." />
                </div>
                <div className="space-y-2">
                    <label htmlFor="personal.accidents" className="text-sm font-medium text-gray-700">Accidentes</label>
                    <textarea id="personal.accidents" {...register("personal.accidents")} className="w-full p-3 border border-gray-300 rounded-md h-16 resize-none" placeholder="Golpes fuertes, caídas, etc." />
                </div>
            </div>

            {/* 5.4 Información Adicional */}
            <div className="space-y-6">
                <h3 className="text-lg font-bold text-purple-600 flex items-center gap-2">
                    📝 5.4 Información Adicional
                </h3>

                <div className="space-y-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <label className="text-sm font-medium text-gray-700">¿Cuenta con informe de especialista?</label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2 min-h-11 cursor-pointer"><input type="radio" className="w-5 h-5" value="Si" {...register("personal.specialistReport")} /> Sí</label>
                            <label className="flex items-center gap-2 min-h-11 cursor-pointer"><input type="radio" className="w-5 h-5" value="No" {...register("personal.specialistReport")} /> No</label>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <label className="text-sm font-medium text-gray-700">¿Realiza alguna terapia?</label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2 min-h-11 cursor-pointer"><input type="radio" className="w-5 h-5" value="Si" {...register("personal.therapy")} /> Sí</label>
                            <label className="flex items-center gap-2 min-h-11 cursor-pointer"><input type="radio" className="w-5 h-5" value="No" {...register("personal.therapy")} /> No</label>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="personal.therapyType" className="text-sm font-medium text-gray-700">¿Qué tipo de terapia realiza?</label>
                        <input id="personal.therapyType" {...register("personal.therapyType")} className="w-full p-3 border border-gray-300 rounded-md" placeholder="Solo si marcó Si" />
                    </div>
                </div>
            </div>

        </div>
    );
}
