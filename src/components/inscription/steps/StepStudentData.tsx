"use client";

import { useFormContext, useFormState } from "react-hook-form";
import { InscriptionData } from "@/lib/schemas/inscriptionSchema";

export function StepStudentData() {
    // Sin esto, React Compiler memoriza el formulario y los mensajes de error no aparecen.
    "use no memo";

    const { register, control } = useFormContext<InscriptionData>();
    const { errors } = useFormState({ control });

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label htmlFor="student.lastName" className="text-sm font-medium text-gray-700">Apellidos del Alumno</label>
                    <input id="student.lastName" {...register("student.lastName")} className="w-full p-3 border border-gray-300 rounded-md" />
                    {errors.student?.lastName && <p className="text-red-600 text-sm font-medium">{errors.student.lastName.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="student.firstName" className="text-sm font-medium text-gray-700">Nombres del Alumno</label>
                    <input id="student.firstName" {...register("student.firstName")} className="w-full p-3 border border-gray-300 rounded-md" />
                    {errors.student?.firstName && <p className="text-red-600 text-sm font-medium">{errors.student.firstName.message}</p>}
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="space-y-2 col-span-2">
                    <label htmlFor="student.birthDate" className="text-sm font-medium text-gray-700">Fecha de Nacimiento</label>
                    <input id="student.birthDate" type="date" {...register("student.birthDate")} className="w-full p-3 border border-gray-300 rounded-md" />
                    {errors.student?.birthDate && <p className="text-red-600 text-sm font-medium">{errors.student.birthDate.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="student.age" className="text-sm font-medium text-gray-700">Edad (Años)</label>
                    <input id="student.age" inputMode="numeric"
                        {...register("student.age")}
                        className="w-full p-3 border border-gray-300 rounded-md"
                        placeholder="Ej: 3"
                    />
                </div>
                <div className="space-y-2">
                    <label htmlFor="student.siblings" className="text-sm font-medium text-gray-700">N° Hermanos</label>
                    <input id="student.siblings" inputMode="numeric" {...register("student.siblings")} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                    <label htmlFor="student.sex" className="text-sm font-medium text-gray-700">Sexo</label>
                    <select id="student.sex" {...register("student.sex")} className="w-full p-3 border border-gray-300 rounded-md bg-white">
                        <option value="">Seleccione</option>
                        <option value="Masculino">Masculino</option>
                        <option value="Femenino">Femenino</option>
                    </select>
                    {errors.student?.sex && <p className="text-red-600 text-sm font-medium">{errors.student.sex.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="student.dni" className="text-sm font-medium text-gray-700">DNI</label>
                    <input id="student.dni" inputMode="numeric" {...register("student.dni")} maxLength={8} className="w-full p-3 border border-gray-300 rounded-md" />
                    {errors.student?.dni && <p className="text-red-600 text-sm font-medium">{errors.student.dni.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="student.insurance" className="text-sm font-medium text-gray-700">Seguro Médico</label>
                    <input id="student.insurance" {...register("student.insurance")} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2 md:col-span-2">
                    <label htmlFor="student.address" className="text-sm font-medium text-gray-700">Dirección</label>
                    <input id="student.address" {...register("student.address")} className="w-full p-3 border border-gray-300 rounded-md" />
                    {errors.student?.address && <p className="text-red-600 text-sm font-medium">{errors.student.address.message}</p>}
                </div>
                <div className="space-y-2">
                    <label htmlFor="student.fixedPhone" className="text-sm font-medium text-gray-700">Teléfono Fijo</label>
                    <input id="student.fixedPhone" type="tel" {...register("student.fixedPhone")} className="w-full p-3 border border-gray-300 rounded-md" />
                </div>
            </div>
        </div>
    );
}
