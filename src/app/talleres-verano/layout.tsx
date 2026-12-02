import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Talleres de verano 2027 (1 a 6 años)",
    description: "Talleres de verano en enero y febrero para niños de 1 a 6 años: arte, juego con agua y naturaleza en el Jardín de la Amistad, Miraflores y Surquillo.",
    path: "/talleres-verano",
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
