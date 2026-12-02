import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Cuna en Miraflores y Surquillo (1 a 2 años)",
    description: "Cuna para niños de 1 a 2 años en Miraflores y Surquillo: cuidado cercano, exploración y juego sensorial, con las familias siempre cerca. Agenda tu visita.",
    path: "/cuna",
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
