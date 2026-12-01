"use client";

import { useFormContext, useFormState } from "react-hook-form";
import { InscriptionData } from "@/lib/schemas/inscriptionSchema";

interface StepParentDataProps {
    type: "guardian1" | "guardian2";
    title: string;
}

export function StepParentData({ type, title }: StepParentDataProps) {
    // Sin esto, React Compiler memoriza el formulario y los mensajes de error no aparecen.
    "use no memo";

    const { register, control } = useFormContext<InscriptionData>();
    const { errors } = useFormState({ control });
    const prefix = type;
    const optional = type === "guardian2";

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-4 border-b border-gray-100 pb-2">
                <h3 className="text-xl font-bold text-gray-800">{title}</h3>
                {optional && <p className="text-sm text-gray-600">Todos estos datos son opcionales.</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                    <label htmlFor={`${prefix}.fullName`} className="text-sm font-medium text-gray-700">Apellidos y Nombres</label>
                    <input id={`${prefix}.fullName`} {...register(`${prefix}.fullName`)} className="w-full p-3 border border-gray-300 rounded-md" />
                    {errors[prefix]?.fullName && <p className="text-red-600 text-sm font-medium">{errors[prefix]?.fullName?.message}</p>}
                </div>

                <div className="space-y-2 md:col-span-2">
                    <label htmlFor={`${prefix}.relationship`} className="text-sm font-medium text-gray-700">Parentesco con el alumno</label>
                    <select id={`${prefix}.relationship`} {...register(`${prefix}.relationship`)} className="w-full p-3 border border-gray-300 rounded-md bg-white">
                        <option value="">Seleccione</option>
                        <option value="Mamá">Mamá</option>
                        <option value="Papá">Papá</option>
                        <option value="Abuela / Abuelo">Abuela / Abuelo</option>
                        <option value="Tía / Tío">Tía / Tío</option>
                        <option value="Tutor(a) legal">Tutor(a) legal</option>
                        <option value="Otro">Otro</option>
                    </select>
                    {errors[prefix]?.relationship && <p className="text-red-600 text-sm font-medium">{errors[prefix]?.relationship?.message}</p>}
                </div>

                <div className="space-y-2">
                    <label htmlFor={`${prefix}.birthDate`} className="text-sm font-medium text-gray-700">Fecha de Nacimiento</label>
                    <input id={`${prefix}.birthDate`} type="date" {...register(`${prefix}.birthDate`)} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${prefix}.age`} className="text-sm font-medium text-gray-700">Edad</label>
                    <input id={`${prefix}.age`} inputMode="numeric" {...register(`${prefix}.age`)} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>

                <div className="space-y-2">
                    <label htmlFor={`${prefix}.dni`} className="text-sm font-medium text-gray-700">DNI</label>
                    <input id={`${prefix}.dni`} inputMode="numeric" {...register(`${prefix}.dni`)} maxLength={8} className="w-full p-3 border border-gray-300 rounded-md" />
                    {errors[prefix]?.dni && <p className="text-red-600 text-sm font-medium">{errors[prefix]?.dni?.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${prefix}.civilStatus`} className="text-sm font-medium text-gray-700">Estado Civil</label>
                    <select id={`${prefix}.civilStatus`} {...register(`${prefix}.civilStatus`)} className="w-full p-3 border border-gray-300 rounded-md bg-white">
                        <option value="">Seleccione</option>
                        <option value="Soltero(a)">Soltero(a)</option>
                        <option value="Casado(a)">Casado(a)</option>
                        <option value="Conviviente">Conviviente</option>
                        <option value="Divorciado(a)">Divorciado(a)</option>
                        <option value="Viudo(a)">Viudo(a)</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label htmlFor={`${prefix}.nationality`} className="text-sm font-medium text-gray-700">Nacionalidad</label>
                    <input id={`${prefix}.nationality`} {...register(`${prefix}.nationality`)} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${prefix}.district`} className="text-sm font-medium text-gray-700">Distrito</label>
                    <input id={`${prefix}.district`} {...register(`${prefix}.district`)} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>

                <div className="space-y-2 md:col-span-2">
                    <label htmlFor={`${prefix}.address`} className="text-sm font-medium text-gray-700">Dirección</label>
                    <input id={`${prefix}.address`} {...register(`${prefix}.address`)} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>

                <div className="space-y-2">
                    <label htmlFor={`${prefix}.profession`} className="text-sm font-medium text-gray-700">Profesión</label>
                    <input id={`${prefix}.profession`} {...register(`${prefix}.profession`)} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${prefix}.educationLevel`} className="text-sm font-medium text-gray-700">Grado de Estudios</label>
                    <select id={`${prefix}.educationLevel`} {...register(`${prefix}.educationLevel`)} className="w-full p-3 border border-gray-300 rounded-md bg-white">
                        <option value="">Seleccione</option>
                        <option value="Primaria incompleta">Primaria incompleta</option>
                        <option value="Primaria completa">Primaria completa</option>
                        <option value="Secundaria incompleta">Secundaria incompleta</option>
                        <option value="Secundaria completa">Secundaria completa</option>
                        <option value="Técnico incompleto">Técnico incompleto</option>
                        <option value="Técnico completo">Técnico completo</option>
                        <option value="Universitaria incompleta">Universitaria incompleta</option>
                        <option value="Universitaria completa">Universitaria completa</option>
                        <option value="Maestría / Posgrado">Maestría / Posgrado</option>
                        <option value="Doctorado">Doctorado</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label htmlFor={`${prefix}.jobTitle`} className="text-sm font-medium text-gray-700">Cargo</label>
                    <input id={`${prefix}.jobTitle`} {...register(`${prefix}.jobTitle`)} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${prefix}.workCenter`} className="text-sm font-medium text-gray-700">Centro de Trabajo</label>
                    <input id={`${prefix}.workCenter`} {...register(`${prefix}.workCenter`)} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>

                <div className="space-y-2">
                    <label htmlFor={`${prefix}.mobilePhone`} className="text-sm font-medium text-gray-700">Celular</label>
                    <input id={`${prefix}.mobilePhone`} type="tel" {...register(`${prefix}.mobilePhone`)} className="w-full p-3 border border-gray-300 rounded-md" />
                    {errors[prefix]?.mobilePhone && <p className="text-red-600 text-sm font-medium">{errors[prefix]?.mobilePhone?.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${prefix}.email`} className="text-sm font-medium text-gray-700">Correo Personal</label>
                    <input id={`${prefix}.email`} type="email" {...register(`${prefix}.email`)} className="w-full p-3 border border-gray-300 rounded-md" />
                    {errors[prefix]?.email && <p className="text-red-600 text-sm font-medium">{errors[prefix]?.email?.message}</p>}
                </div>

                <div className="space-y-2">
                    <label htmlFor={`${prefix}.languages`} className="text-sm font-medium text-gray-700">Lengua materna</label>
                    <select id={`${prefix}.languages`} {...register(`${prefix}.languages`)} className="w-full p-3 border border-gray-300 rounded-md bg-white">
                        <option value="">Seleccione</option>
                        <option value="Español">Español</option>
                        <option value="Inglés">Inglés</option>
                        <option value="Portugués">Portugués</option>
                        <option value="Francés">Francés</option>
                        <option value="Alemán">Alemán</option>
                        <option value="Italiano">Italiano</option>
                        <option value="Chino mandarín">Chino mandarín</option>
                        <option value="Quechua">Quechua</option>
                        <option value="Aimara">Aimara</option>
                        <option value="Otro">Otro</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label htmlFor={`${prefix}.religion`} className="text-sm font-medium text-gray-700">Religión</label>
                    <select id={`${prefix}.religion`} {...register(`${prefix}.religion`)} className="w-full p-3 border border-gray-300 rounded-md bg-white">
                        <option value="">Seleccione</option>
                        <option value="Católica">Católica</option>
                        <option value="Evangélica">Evangélica</option>
                        <option value="Adventista">Adventista</option>
                        <option value="Testigo de Jehová">Testigo de Jehová</option>
                        <option value="Mormona">Mormona</option>
                        <option value="Protestante">Protestante</option>
                        <option value="Budista">Budista</option>
                        <option value="Hindú">Hindú</option>
                        <option value="Judía">Judía</option>
                        <option value="Musulmana">Musulmana</option>
                        <option value="Ninguna">Ninguna</option>
                        <option value="Creyente sin afiliación formal">Creyente sin afiliación formal</option>
                        <option value="Ateo/a">Ateo/a</option>
                        <option value="Agnóstica">Agnóstica</option>
                        <option value="No sabe / No responde">No sabe / No responde</option>
                        <option value="Otra">Otra</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
