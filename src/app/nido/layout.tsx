import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Nido en Miraflores y Surquillo (3 a 5 años)",
    description: "Nido para niños de 3 a 5 años en Miraflores y Surquillo. Aprendizaje activo, lectura y escritura con sentido y preparación para primaria. Admisión 2027.",
    path: "/nido",
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
