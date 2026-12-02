import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "After School en Miraflores y Surquillo",
    description: "Tardes acompañadas de 1:00 a 4:30 p. m. en el Jardín de la Amistad: juego libre, talleres creativos y dinámicas de grupo en Miraflores y Surquillo.",
    path: "/after-school",
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
