import Link from "next/link";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { CurrentYear } from "@/components/CurrentYear";

export function Footer() {
    return (
        <footer className="bg-[#1B4965] text-white py-12 relative z-[100] border-none !border-0 before:!content-none after:!content-none mt-[-1px] overflow-hidden" style={{ backgroundImage: 'none', borderTop: 'none' }}>
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* About */}
                    <div>
                        <h3 className="text-xl font-bold mb-4 text-[#FF7F50]">Jardín de la Amistad</h3>
                        <p className="text-gray-300 font-medium">
                            Educando con amor y excelencia desde hace más de 30 años.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-[#FF7F50]">Enlaces Rápidos</h3>
                        <ul className="space-y-2">
                            <li><Link href="/cuna" className="text-gray-300 hover:text-white transition-colors font-medium">Cuna</Link></li>
                            <li><Link href="/nido" className="text-gray-300 hover:text-white transition-colors font-medium">Nido</Link></li>
                            <li><Link href="/after-school" className="text-gray-300 hover:text-white transition-colors font-medium">After School</Link></li>
                            <li><Link href="https://centrodeestimulaciontemprana.jardindelaamistad.edu.pe/" className="text-gray-300 hover:text-white transition-colors font-medium">Estimulación Temprana</Link></li>
                            <li><Link href="/talleres-verano" className="text-gray-300 hover:text-white transition-colors font-medium">Talleres de verano</Link></li>
                            <li><Link href="/contacto" className="text-gray-300 hover:text-white transition-colors font-medium">Contacto</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-[#FF7F50]">Contacto</h3>
                        <ul className="space-y-4 text-gray-300 text-sm font-medium">
                            <li>
                                <strong className="text-white block mb-1 text-base">Sede Miraflores</strong>
                                <div className="flex items-start space-x-2">
                                    <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-[#FF7F50]" />
                                    <span>General Suárez 1310, Miraflores</span>
                                </div>
                                <div className="flex items-center space-x-2 mt-1">
                                    <Phone className="h-4 w-4 flex-shrink-0 text-[#FF7F50]" />
                                    <span>905 455 922</span>
                                </div>
                            </li>
                            <li>
                                <strong className="text-white block mb-1 text-base">Sede Las Palomas</strong>
                                <div className="flex items-start space-x-2">
                                    <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-[#FF7F50]" />
                                    <span>Las Palomas 213, Surquillo</span>
                                </div>
                                <div className="flex items-center space-x-2 mt-1">
                                    <Phone className="h-4 w-4 flex-shrink-0 text-[#FF7F50]" />
                                    <span>01 304 2922 / 902 159 500</span>
                                </div>
                            </li>
                        </ul>
                        <div className="flex space-x-4 mt-4">
                            <a href="https://www.facebook.com/jardindelaamistad" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[#FF7F50] hover:text-[#FF7F50]/80 transition-colors"><Facebook className="h-6 w-6" /></a>
                            <a href="https://www.instagram.com/nidojardindelaamistad/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[#FF7F50] hover:text-[#FF7F50]/80 transition-colors"><Instagram className="h-6 w-6" /></a>
                            <a href="https://www.tiktok.com/@nidojardindelaamistad" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-[#FF7F50] hover:text-[#FF7F50]/80 transition-colors">
                                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Separator */}
                <div className="w-full h-px bg-white/10 my-8" />

                <div className="text-center text-gray-400 text-sm">
                    © <CurrentYear serverYear={new Date().getFullYear()} /> Nido Jardín de la Amistad. Todos los derechos reservados.
                </div>
                <div className="text-center text-gray-400 text-xs mt-3">
                    Powered by{" "}
                    <a href="https://www.agentumlabs.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                        Agentum Labs
                    </a>
                </div>
            </div>
        </footer>
    );
}
