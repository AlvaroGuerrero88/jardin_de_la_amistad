import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
    title: "Contacto: sedes en Miraflores y Surquillo",
    description: "Direcciones, teléfonos, mapas y WhatsApp de nuestras sedes en Miraflores (General Suárez 1310) y Surquillo (Las Palomas 213). Lunes a viernes, 8 a. m. a 5 p. m.",
    path: "/contacto",
});

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
