// Datos estructurados para buscadores y asistentes de IA.
export function JsonLd({ data }: { data: object | object[] }) {
    const graph = { "@context": "https://schema.org", "@graph": Array.isArray(data) ? data : [data] };
    // "<" escapado para que ningún texto pueda cerrar la etiqueta <script>.
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\u003c") }} />;
}
