import { Fragment } from "react";
import Link from "next/link";
import { Facebook, Instagram } from "lucide-react";
import { CurrentYear } from "@/components/CurrentYear";
import { PROGRAMS } from "@/lib/programs";
import { phoneE164 } from "@/lib/site";
import { SEDES } from "@/lib/whatsapp";
import { Wave } from "@/components/Wave";

const link = "inline-flex min-h-11 items-center text-navy underline-offset-4 hover:underline md:min-h-9";
const social = "flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-sm transition-colors hover:bg-star";

export function Footer() {
    return (
        <footer className="relative bg-cloud text-navy">
            {/* Onda superior: el celeste sube directamente sobre la última sección, sin franja blanca */}
            <Wave fill="fill-cloud" className="bottom-full top-auto" />
            <div className="mx-auto max-w-[1184px] px-5 pt-12 pb-12 md:px-8">
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
                    <div className="col-span-2 lg:col-span-1">
                        <p className="text-2xl font-bold">Jardín de la Amistad</p>
                        <p className="mt-2">Educando con amor y excelencia. Desde 1991.</p>
                        <div className="mt-5 flex gap-3">
                            <a href="https://www.facebook.com/jardindelaamistad" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={social}><Facebook className="h-5 w-5" /></a>
                            <a href="https://www.instagram.com/nidojardindelaamistad/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={social}><Instagram className="h-5 w-5" /></a>
                            <a href="https://www.tiktok.com/@nidojardindelaamistad" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className={social}>
                                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    <div>
                        <p className="text-lg font-bold">Programas</p>
                        <ul className="mt-2">
                            {PROGRAMS.map((program) => (
                                <li key={program.name}><Link href={program.href} className={link}>{program.name}</Link></li>
                            ))}
                            <li><Link href="/terapias" className={link}>Terapias</Link></li>
                        </ul>
                    </div>

                    <div>
                        <p className="text-lg font-bold">Familias</p>
                        <ul className="mt-2">
                            <li><Link href="/#admision" className={link}>Admisión 2027</Link></li>
                            <li><Link href="/ficha-inscripcion" className={link}>Ficha de inscripción</Link></li>
                            <li><Link href="/#preguntas" className={link}>Preguntas frecuentes</Link></li>
                            <li><Link href="/contacto" className={link}>Contacto</Link></li>
                            <li><a href="https://jardindelaamistad.sieweb.com.pe/sistema/login" target="_blank" rel="noopener noreferrer" className={link}>Intranet</a></li>
                        </ul>
                    </div>

                    <div className="col-span-2 flex flex-col gap-5 lg:col-span-1">
                        <p className="text-lg font-bold">Sedes</p>
                        {SEDES.map((sede) => (
                            <div key={sede.id}>
                                <Link href={sede.page} className={`${link} font-semibold`}>Sede {sede.name}</Link>
                                <p>{sede.address}</p>
                                {/* Texto en línea con " · " para que los números no se lean pegados */}
                                <p>
                                    {sede.phones.map((phone, index) => (
                                        <Fragment key={phone}>
                                            {index > 0 && " · "}
                                            <a href={`tel:${phoneE164(phone).replace(/\s/g, "")}`} className={link}>{phone}</a>
                                        </Fragment>
                                    ))}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-10 flex flex-col gap-2 border-t border-navy/15 pt-6 text-sm text-soft md:flex-row md:justify-between">
                    <p>
                        © <CurrentYear serverYear={new Date().getFullYear()} /> Nido Jardín de la Amistad. Todos los derechos reservados.
                        {" · "}
                        <Link href="/politica-de-privacidad" className="underline hover:text-navy">Política de privacidad</Link>
                    </p>
                    <p>Powered by <a href="https://www.agentumlabs.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-navy">Agentum Labs</a></p>
                </div>
            </div>
        </footer>
    );
}
