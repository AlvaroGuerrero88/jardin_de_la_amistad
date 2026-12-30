import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import type { ReactNode } from "react";
import { Section } from "@/components/ui/section";
import { pageMetadata } from "@/lib/site";
import { PRIVACY_EMAIL } from "@/lib/inscription";

export const metadata = pageMetadata({
    title: "Política de privacidad",
    description: "Cómo el Nido Jardín de la Amistad recibe, usa y protege los datos de las familias y de los niños, y cómo pedir acceso, corrección o eliminación.",
    path: "/politica-de-privacidad",
});

// El texto vive en content/politica-de-privacidad.md y se lee al construir la web.
async function loadPolicy(): Promise<string | null> {
    try {
        const text = await readFile(path.join(process.cwd(), "content", "politica-de-privacidad.md"), "utf8");
        return text.trim() ? text : null;
    } catch {
        return null;
    }
}

// Markdown básico: títulos (#, ##, ###), párrafos, listas (- o 1.), **negrita** y [enlaces](url).
function inline(text: string): ReactNode[] {
    const nodes: ReactNode[] = [];
    const pattern = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
    let last = 0;
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(text))) {
        if (match.index > last) nodes.push(text.slice(last, match.index));
        const key = `${match.index}`;
        if (match[1]) {
            nodes.push(<strong key={key}>{match[1]}</strong>);
        } else {
            const href = match[3];
            const safe = /^(https?:|mailto:|\/|#)/.test(href);
            const external = /^https?:/.test(href);
            nodes.push(
                safe ? (
                    <a key={key} href={href} className="text-orange-800 underline" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {match[2]}
                    </a>
                ) : (
                    match[2]
                ),
            );
        }
        last = pattern.lastIndex;
    }
    if (last < text.length) nodes.push(text.slice(last));
    return nodes;
}

function renderMarkdown(markdown: string): ReactNode[] {
    const blocks: ReactNode[] = [];
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    let paragraph: string[] = [];
    let list: { ordered: boolean; items: string[] } | null = null;

    const flush = () => {
        if (paragraph.length) {
            blocks.push(<p key={blocks.length}>{inline(paragraph.join(" "))}</p>);
            paragraph = [];
        }
        if (list) {
            const items = list.items.map((item, i) => <li key={i}>{inline(item)}</li>);
            blocks.push(
                list.ordered ? (
                    <ol key={blocks.length} className="list-decimal pl-6 space-y-1">{items}</ol>
                ) : (
                    <ul key={blocks.length} className="list-disc pl-6 space-y-1">{items}</ul>
                ),
            );
            list = null;
        }
    };

    for (const raw of lines) {
        const line = raw.trim();
        const heading = /^(#{1,3})\s+(.*)$/.exec(line);
        const bullet = /^[-*]\s+(.*)$/.exec(line);
        const numbered = /^\d+[.)]\s+(.*)$/.exec(line);

        if (!line) {
            flush();
        } else if (heading) {
            flush();
            const level = heading[1].length;
            const content = inline(heading[2]);
            // El # del archivo se muestra como subtítulo: la página ya tiene su propio h1.
            blocks.push(
                level <= 2 ? (
                    <h2 key={blocks.length} className="text-2xl font-bold text-gray-900 pt-4">{content}</h2>
                ) : (
                    <h3 key={blocks.length} className="text-xl font-bold text-gray-900 pt-2">{content}</h3>
                ),
            );
        } else if (bullet || numbered) {
            const ordered = Boolean(numbered);
            if (paragraph.length || (list && list.ordered !== ordered)) flush();
            list ??= { ordered, items: [] };
            list.items.push((bullet ?? numbered)![1]);
        } else {
            if (list) flush();
            paragraph.push(line);
        }
    }
    flush();
    return blocks;
}

export default async function PrivacyPolicyPage() {
    const policy = await loadPolicy();

    return (
        <div className="min-h-screen bg-white">
            <section className="pt-40 pb-10 px-5 md:px-8 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">Política de privacidad</h1>
            </section>

            <Section className="pt-0 md:pt-0">
                <article className="max-w-3xl mx-auto space-y-4 text-gray-700 leading-relaxed">
                    {policy ? (
                        renderMarkdown(policy)
                    ) : (
                        <>
                            <h2 className="text-2xl font-bold text-gray-900">Política de privacidad en revisión</h2>
                            <p>
                                Estamos terminando de revisar el texto completo de nuestra Política de privacidad. Mientras tanto, puedes
                                escribirnos a{" "}
                                <a href={`mailto:${PRIVACY_EMAIL}`} className="text-orange-800 underline">{PRIVACY_EMAIL}</a>{" "}
                                para cualquier consulta sobre tus datos o los de tu hijo(a), o para pedir acceso, corrección o eliminación.
                            </p>
                            <p>
                                <Link href="/contacto" className="text-orange-800 underline">Ver datos de contacto</Link>
                            </p>
                        </>
                    )}
                </article>
            </Section>
        </div>
    );
}
