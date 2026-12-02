import { SedePage } from "@/components/SedePage";
import { pageMetadata } from "@/lib/site";
import { SEDES } from "@/lib/whatsapp";

const sede = SEDES.find((item) => item.id === "las-palomas")!;

export const metadata = pageMetadata({
    title: "Nido en Surquillo – Sede Las Palomas",
    description: "Nido y cuna de 1 a 5 años en Las Palomas 213, Surquillo. Aprendizaje activo a través del juego. Mira el mapa, llama al 01 304 2922 o escríbenos por WhatsApp.",
    path: sede.page,
});

export default function NidoSurquillo() {
    return (
        <SedePage
            sede={sede}
            title="Nido en Surquillo"
            photoAlt="Fachada de la sede Las Palomas del Jardín de la Amistad en Surquillo, con su letrero, rejas blancas y murales de colores"
            intro={[
                "En Las Palomas 213 está nuestra sede de Surquillo, con cuna y nido para niños de 1 a 5 años. Es una opción cercana para familias de Surquillo y de los distritos vecinos, como Miraflores, San Borja, San Isidro y Surco.",
                "Aquí cada niño aprende a su ritmo y a través del juego: con biblioteca propia en la sede, proyectos que nacen de sus preguntas y mucho tiempo para moverse y crear. Puedes llamarnos al teléfono fijo o escribirnos por WhatsApp para agendar tu recorrido.",
            ]}
        />
    );
}
