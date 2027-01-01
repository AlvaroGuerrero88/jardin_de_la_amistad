import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Terapia de lenguaje en Surquillo y Miraflores",
    description: "Terapia de lenguaje para niños en Surquillo y Miraflores, con la Lic. Noelia Portal Quezada (C.T.M.P. 6886). Evaluación inicial, plan personalizado y seguimiento con la familia. Agenda por WhatsApp.",
    path: "/terapias",
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
