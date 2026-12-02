import { cn } from "@/lib/utils";

const PATH = "M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z";

// Solo el borde curvo de PATH, para dibujarlo como línea.
const EDGE = "M0,27.35A600.21,600.21,0,0,0,321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3";

interface WaveProps {
    /** Color de la sección a la que se pasa, p. ej. "fill-white". */
    fill: string;
    /** Borde decorativo que se mece detrás de la onda, p. ej. "fill-star". */
    accent?: string;
    className?: string;
}

// Onda del borde inferior de una sección. Se coloca dentro de un contenedor "relative".
export function Wave({ fill, accent, className }: WaveProps) {
    return (
        <div aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 -bottom-px h-10 rotate-180 md:h-20", className)}>
            {accent && (
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="wave-sway absolute -left-[4%] top-0 hidden h-[125%] w-[108%] md:block">
                    <path d={PATH} className={accent} />
                </svg>
            )}
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <path d={PATH} className={fill} />
            </svg>
            {/* En celular la onda de atrás asomaba en dos pedazos: allí el acento es una línea continua sobre el borde */}
            {accent && (
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible md:hidden">
                    <path d={EDGE} fill="none" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="stroke-star" />
                </svg>
            )}
        </div>
    );
}
