import { SedePage } from "@/components/SedePage";
import { pageMetadata } from "@/lib/site";
import { SEDES } from "@/lib/whatsapp";

const sede = SEDES.find((item) => item.id === "miraflores")!;

export const metadata = pageMetadata({
    title: "Nido en Miraflores – Sede General Suárez",
    description: "Nido y cuna de 1 a 5 años en General Suárez 1310, Miraflores. Aprendizaje activo a través del juego. Mira el mapa y agenda tu visita por WhatsApp.",
    path: sede.page,
});

export default function NidoMiraflores() {
    return (
        <SedePage
            sede={sede}
            title="Nido en Miraflores"
            photoAlt="Fachada blanca de la sede Miraflores del Jardín de la Amistad, con murales infantiles y escalera de entrada, en General Suárez 1310"
            intro={[
                "En la calle General Suárez recibimos a niños de 1 a 5 años en cuna y nido. Es la sede pensada para familias que viven o trabajan en Miraflores: los niños juegan, exploran y empiezan a leer y escribir con sentido, acompañados por maestras especializadas en primera infancia.",
                "Su día combina asamblea, proyectos, inglés y música, movimiento y un cuento antes de volver a casa. Las puertas están abiertas: ven a conocer el espacio y a las maestras antes de decidir.",
            ]}
        />
    );
}
