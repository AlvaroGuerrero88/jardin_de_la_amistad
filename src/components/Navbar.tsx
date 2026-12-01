"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { PROGRAMS } from "@/lib/programs";
import { cn } from "@/lib/utils";

const INTRANET = "https://jardindelaamistad.sieweb.com.pe/sistema/login";

const links = [
    { name: "Admisión", href: "/#admision" },
    { name: "Nosotros", href: "/#nosotros" },
    { name: "Contacto", href: "/contacto" },
];

export function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [programsOpen, setProgramsOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);

    // Cerrar con Escape o al tocar fuera.
    useEffect(() => {
        const closeAll = () => {
            setMenuOpen(false);
            setProgramsOpen(false);
        };
        const onKey = (event: KeyboardEvent) => event.key === "Escape" && closeAll();
        const onPointer = (event: PointerEvent) => {
            if (!headerRef.current?.contains(event.target as Node)) closeAll();
        };
        document.addEventListener("keydown", onKey);
        document.addEventListener("pointerdown", onPointer);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("pointerdown", onPointer);
        };
    }, []);

    const closeMenus = () => {
        setMenuOpen(false);
        setProgramsOpen(false);
    };

    const desktopLink = "flex min-h-11 items-center rounded-full px-4 font-semibold text-navy hover:bg-sun";
    const mobileLink = "flex min-h-12 items-center rounded-2xl px-4 text-lg font-semibold text-navy hover:bg-sun";

    return (
        <header ref={headerRef} className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white">
            <nav aria-label="Principal" className="mx-auto flex h-16 max-w-[1184px] items-center justify-between px-5 md:h-[72px] md:px-8">
                <Link href="/" onClick={closeMenus} aria-label="Jardín de la Amistad, inicio">
                    <Image src="/logo.png" alt="" width={1024} height={417} priority className="h-11 w-auto md:h-12" />
                </Link>

                <div className="hidden items-center gap-1 lg:flex">
                    <div className="relative">
                        <button type="button" aria-expanded={programsOpen} aria-controls="menu-programas" onClick={() => setProgramsOpen(!programsOpen)} className={desktopLink}>
                            Programas
                            <ChevronDown className={cn("ml-1 h-5 w-5 transition-transform", programsOpen && "rotate-180")} aria-hidden="true" />
                        </button>
                        {programsOpen && (
                            <ul id="menu-programas" className="absolute left-0 top-full mt-2 w-72 rounded-3xl border border-line bg-white p-2 shadow-lg">
                                {PROGRAMS.map((program) => (
                                    <li key={program.name}>
                                        <Link href={program.href} onClick={closeMenus} className="block rounded-2xl px-4 py-2.5 hover:bg-sun">
                                            <span className="block font-semibold">{program.name}</span>
                                            <span className={cn("block text-sm font-medium", program.ageColor)}>{program.age}</span>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} onClick={closeMenus} className={desktopLink}>{link.name}</Link>
                    ))}
                    <a href={INTRANET} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "ml-3")}>Intranet</a>
                </div>

                <button type="button" aria-expanded={menuOpen} aria-controls="menu-movil" onClick={() => setMenuOpen(!menuOpen)} className="-mr-2 flex min-h-11 items-center gap-2 rounded-full px-3 font-semibold text-navy lg:hidden">
                    {menuOpen ? "Cerrar" : "Menú"}
                    {menuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
                </button>
            </nav>

            {menuOpen && (
                <div id="menu-movil" className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-line bg-white px-3 pt-3 pb-24 lg:hidden">
                    <p className="px-4 pb-1 pt-2 text-sm font-semibold text-soft">Programas</p>
                    {PROGRAMS.map((program) => (
                        <Link key={program.name} href={program.href} onClick={closeMenus} className={cn(mobileLink, "justify-between gap-3")}>
                            <span>{program.name}</span>
                            <span className={cn("text-right text-sm font-medium", program.ageColor)}>{program.age}</span>
                        </Link>
                    ))}
                    <div className="mx-4 my-2 h-px bg-line" />
                    {links.map((link) => (
                        <Link key={link.href} href={link.href} onClick={closeMenus} className={mobileLink}>{link.name}</Link>
                    ))}
                    <Link href="/ficha-inscripcion" onClick={closeMenus} className={mobileLink}>Ficha de inscripción</Link>
                    <a href={INTRANET} target="_blank" rel="noopener noreferrer" className={mobileLink}>Intranet</a>
                </div>
            )}
        </header>
    );
}
