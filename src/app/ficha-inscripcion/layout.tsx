import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Ficha de inscripción 2027",
    description: "Completa en línea la ficha de inscripción 2027 del Nido Jardín de la Amistad, descárgala en PDF y preséntala en secretaría. Tus datos no salen de tu equipo.",
    path: "/ficha-inscripcion",
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
