import Image from "next/image";
import type { CSSProperties } from "react";
import { Hand, MessageSquare, User } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { Star } from "@/components/Star";
import { Wave } from "@/components/Wave";
import { WhatsAppCTA } from "@/components/WhatsAppProvider";
import { AgeSignals } from "@/components/terapias/AgeSignals";
import { TerapiasFaq } from "@/components/terapias/TerapiasFaq";
import { buttonVariants } from "@/components/ui/button";
import { SEDE_FICHA, SEDE_IDS, breadcrumbJsonLd, faqJsonLd } from "@/lib/site";
import { TERAPIAS_MESSAGE, TERAPIAS_WAITLIST_MESSAGE, WHATSAPP_NUMBERS, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const CINCO_SENTIDOS = "https://centrodeestimulaciontemprana.jardindelaamistad.edu.pe/";
const NUMBER = WHATSAPP_NUMBERS.lasPalomas;

// Retraso de las animaciones en cadena.
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

// Tarjetas que se elevan al pasar el mouse.
const lift = "transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(27,42,82,0.12)] motion-reduce:transform-none";

const textLink = "mt-auto inline-flex min-h-11 items-center font-bold text-navy underline-offset-4 hover:underline";

const therapies = [
    {
        name: "Lenguaje",
        icon: MessageSquare,
        status: "Disponible",
        available: true,
        card: "border-peach bg-peach-soft",
        iconBg: "bg-peach text-peach-ink",
        items: ["Retraso del lenguaje", "Articulación y pronunciación", "Comprensión de instrucciones", "Funciones orales: masticación, deglución", "Respiración oral"],
        link: { text: "Consultar por WhatsApp →", message: TERAPIAS_MESSAGE },
    },
    {
        name: "Ocupacional",
        icon: Hand,
        status: "Próximamente",
        available: false,
        card: "border-mint-line bg-mint-soft",
        iconBg: "bg-mint-line text-mint-ink",
        badge: "border-mint-ink text-mint-ink",
        text: "Motricidad fina, integración sensorial y autonomía en el día a día: vestirse, comer, jugar.",
        link: { text: "Únete a la lista de espera →", message: TERAPIAS_WAITLIST_MESSAGE },
    },
    {
        name: "Conductual",
        icon: User,
        status: "Próximamente",
        available: false,
        card: "border-yellow-200 bg-honey-soft",
        iconBg: "bg-yellow-200 text-honey-ink",
        badge: "border-honey-ink text-honey-ink",
        text: "Regulación emocional, atención y habilidades sociales, con pautas claras para casa y el aula.",
        link: { text: "Únete a la lista de espera →", message: TERAPIAS_WAITLIST_MESSAGE },
    },
];

const steps = [
    { title: "Evaluación inicial", text: "Conocemos a tu hijo y lo que te preocupa." },
    { title: "Plan personalizado", text: "Objetivos claros, pensados para él." },
    { title: "Sesiones", text: "Con juego y materiales de su edad." },
    { title: "Familia y maestras", text: "Seguimos su progreso juntos, en casa y en el aula." },
];

const questions = [
    { q: "¿Atienden a niños que no estudian en el jardín?", a: "Sí. Atendemos a niños del jardín y también a niños de otros nidos y colegios, o que todavía no van a ninguno." },
    { q: "¿Desde qué edad atienden?", a: "Desde los 18 meses. Si tu bebé es menor, te orientamos con gusto o te recomendamos nuestro programa de estimulación temprana Cinco Sentidos." },
    { q: "¿Cuánto dura cada sesión y cuántas son por semana?", a: "Cada sesión dura 45 minutos. La frecuencia la indica la terapeuta después de evaluar a tu hijo; por lo general es de 1 a 2 veces por semana, según lo que necesite." },
    { q: "¿Necesito una orden médica para empezar?", a: "No. Empezamos con una evaluación inicial, en la que conocemos a tu hijo y lo que te preocupa. Con ella armamos su plan. Si ya tienes informes de su pediatra o de otros especialistas, tráelos: nos ayudan mucho." },
];

const h2 = "text-[28px] font-extrabold leading-[1.2] md:text-[40px]";

export default function TerapiasPage() {
    return (
        <>
            {/* Portada */}
            <section className="relative overflow-hidden bg-cream px-[18px] pb-24 pt-[120px] text-navy md:px-6 md:pb-36 md:pt-32">
                <div className="mx-auto flex max-w-[1100px] flex-col gap-12 md:flex-row md:items-center">
                    <div className="min-w-0 md:flex-[1_1_560px]">
                        <p className="hero-enter inline-block rounded-lg bg-star px-3 py-1.5 text-sm font-bold">Terapias 2027 · Vacantes limitadas</p>
                        <h1 className="hero-enter mt-[18px] text-[31px] font-extrabold leading-[1.1] tracking-[-0.5px] md:text-[46px] md:tracking-[-1px]" style={delay(120)}>
                            Cada niño tiene su ritmo.
                            <br />
                            <span className="whitespace-nowrap bg-[linear-gradient(transparent_62%,var(--star)_62%)]">Te acompañamos</span> en el suyo.
                        </h1>
                        <p className="hero-enter mt-5 max-w-[520px] text-lg leading-normal md:text-xl" style={delay(240)}>
                            Terapia de lenguaje para niños en Surquillo y Miraflores, con un plan para tu hijo y seguimiento junto a su familia y sus maestras.
                        </p>
                        <div data-hero-cta className="hero-enter mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={delay(360)}>
                            <WhatsAppCTA message={TERAPIAS_MESSAGE} number={NUMBER} className="pulse-ring">Agenda una evaluación</WhatsAppCTA>
                            <a href="#senales" className={buttonVariants({ variant: "outline", size: "lg" })}>Ver señales por edad</a>
                        </div>
                    </div>

                    <div className="hero-enter relative min-w-0 py-[18px] pr-[18px] md:flex-[1_1_440px]" style={delay(300)}>
                        <div aria-hidden="true" className="drift absolute right-0 top-0 h-[76%] w-[72%] rounded-[40px] bg-mint" />
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] border-[6px] border-white shadow-[0_24px_60px_rgba(27,42,82,0.20)]">
                            <Image
                                src="/images/terapias/sesion-lenguaje.jpg"
                                alt="Lic. Noelia Portal muestra una tarjeta con un león a un niño durante una sesión de terapia de lenguaje"
                                fill
                                priority
                                sizes="(min-width: 768px) 480px, 100vw"
                                className="object-cover object-[45%_40%]"
                            />
                        </div>
                        <div className="bob absolute -bottom-3.5 right-2 flex items-center gap-3 rounded-[18px] bg-white py-3 pl-3 pr-[18px] shadow-[0_12px_30px_rgba(27,42,82,0.16)] md:bottom-auto md:right-[-6px] md:top-14">
                            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-peach text-peach-ink">
                                <MessageSquare className="h-[22px] w-[22px]" aria-hidden="true" />
                            </span>
                            <span className="flex flex-col leading-tight">
                                <strong className="text-base">Terapia de lenguaje</strong>
                                <span className="text-sm text-soft">Aprender jugando</span>
                            </span>
                        </div>
                        <Star className="twinkle absolute -bottom-[18px] -left-1.5 w-12 md:-bottom-1 md:-left-5" />
                    </div>
                </div>
                <Wave fill="fill-white" />
            </section>

            {/* Señales por edad */}
            <section id="senales" aria-labelledby="senales-titulo" className="scroll-mt-20 px-[18px] py-14 md:px-6">
                <div data-reveal className="mx-auto max-w-[1000px] rounded-3xl border-2 border-yellow-200 bg-cream px-[18px] py-6 md:rounded-[32px] md:p-10">
                    <h2 id="senales-titulo" className="text-[28px] font-extrabold leading-[1.2] md:text-4xl">¿Qué hace la mayoría de niños a su edad?</h2>
                    <p className="mt-2.5 max-w-[680px] text-[17px] leading-normal">
                        Elige la edad de tu hijo, de 18 meses a 4 años. Si aún no hace alguna de estas cosas, no es un diagnóstico: es una buena razón para conversar.
                    </p>
                    <AgeSignals />
                    <div className="mt-[18px] flex flex-wrap items-center justify-between gap-4">
                        <p className="text-sm text-soft">Fuente: CDC, «Aprenda los signos. Reaccione pronto.» · Revisado por Lic. Noelia Portal</p>
                        <WhatsAppCTA message={TERAPIAS_MESSAGE} number={NUMBER} className="min-h-12 px-5 text-base">Conversemos por WhatsApp</WhatsAppCTA>
                    </div>
                </div>
            </section>

            {/* Nuestras terapias */}
            <section aria-labelledby="terapias-titulo" className="px-[18px] pb-16 pt-6 md:px-6">
                <div className="mx-auto max-w-[1100px]">
                    <h2 id="terapias-titulo" data-reveal className={cn(h2, "text-center")}>Nuestras terapias</h2>
                    <ul className="mt-9 grid gap-6 md:grid-cols-3">
                        {therapies.map((therapy, index) => (
                            <li key={therapy.name} data-reveal style={delay(index * 110)}>
                                <article className={cn("flex h-full flex-col gap-3.5 rounded-[28px] border-2 p-[30px]", therapy.card, lift)}>
                                    <div className="flex items-center justify-between">
                                        <span className={cn("flex h-16 w-16 items-center justify-center rounded-full", therapy.iconBg)}>
                                            <therapy.icon className="h-[30px] w-[30px]" aria-hidden="true" />
                                        </span>
                                        <span
                                            className={cn(
                                                "rounded-full px-3 py-[5px] text-[13px] font-bold",
                                                therapy.available ? "bg-whatsapp text-white" : cn("border bg-white", therapy.badge),
                                            )}
                                        >
                                            {therapy.status}
                                        </span>
                                    </div>
                                    <h3 className="text-[26px] font-extrabold">{therapy.name}</h3>
                                    {therapy.items ? (
                                        <ul className="list-disc pl-5 text-base leading-relaxed">
                                            {therapy.items.map((item) => (
                                                <li key={item}>{item}</li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-base leading-relaxed">{therapy.text}</p>
                                    )}
                                    <a href={whatsappLink(therapy.link.message, NUMBER)} target="_blank" rel="noopener noreferrer" className={textLink}>
                                        {therapy.link.text}
                                    </a>
                                </article>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Cómo trabajamos */}
            <section aria-labelledby="como-titulo" className="bg-ice px-[18px] py-16 md:px-6">
                <div className="mx-auto max-w-[1100px]">
                    <h2 id="como-titulo" data-reveal className={cn(h2, "text-center")}>Cómo trabajamos</h2>
                    <ol className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
                        {steps.map((step, index) => {
                            const last = index === steps.length - 1;
                            return (
                                <li key={step.title} data-reveal style={delay(index * 110)}>
                                    <div className={cn("h-full rounded-3xl p-6", last ? "bg-navy text-white" : "bg-white", lift)}>
                                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-star text-[22px] font-extrabold text-navy" aria-hidden="true">
                                            {index + 1}
                                        </span>
                                        <h3 className="my-1.5 text-xl font-bold">
                                            <span className="sr-only">Paso {index + 1}: </span>
                                            {step.title}
                                        </h3>
                                        <p className="text-[15px] leading-[1.55]">{step.text}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </section>

            {/* Quién atiende y dónde */}
            <section className="px-[18px] py-16 md:px-6">
                <div className="mx-auto flex max-w-[1100px] flex-col gap-8 md:flex-row md:items-stretch">
                    <div data-reveal className="flex min-w-0 flex-wrap items-center gap-6 rounded-[28px] bg-peach-soft p-8 md:flex-[1_1_480px]">
                        <div className="relative h-40 w-40 flex-none overflow-hidden rounded-full border-4 border-white bg-peach shadow-[0_8px_24px_rgba(27,42,82,0.12)]">
                            <Image
                                src="/images/terapias/noelia-portal.png"
                                alt="Lic. Noelia Portal, terapeuta de lenguaje, sonriendo con uniforme blanco y lentes"
                                fill
                                sizes="160px"
                                className="object-cover object-top"
                            />
                        </div>
                        <div className="min-w-0 flex-[1_1_200px]">
                            <p className="text-sm font-bold text-peach-ink">QUIÉN ATIENDE</p>
                            <h2 className="mt-1.5 text-[26px] font-extrabold leading-tight md:text-[30px]">Lic. Noelia Portal Quezada</h2>
                            <p className="mt-2 text-[17px] leading-normal">
                                Tecnóloga Médica · Terapeuta de Lenguaje
                                <br />
                                C.T.M.P. N.° 6886
                            </p>
                        </div>
                    </div>
                    <div className="flex min-w-0 flex-col gap-4 md:flex-[1_1_420px]">
                        <p data-reveal className="text-sm font-bold text-mint-ink">DÓNDE</p>
                        {SEDE_IDS.map((id, index) => (
                            <div key={id} data-reveal style={delay(index * 110)} className="rounded-[20px] border-2 border-line px-6 py-5">
                                <h3 className="text-xl font-bold">Sede {SEDE_FICHA[id].name}</h3>
                                <p className="mt-1 text-base">{SEDE_FICHA[id].address}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Cinco Sentidos */}
            <section className="px-[18px] pb-16 md:px-6">
                <div data-reveal className="mx-auto max-w-[1100px]">
                    <a
                        href={CINCO_SENTIDOS}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn("flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-indigo px-6 py-[30px] text-white md:px-9", lift)}
                    >
                        <span>
                            <span className="block text-sm font-bold text-lilac">ESTIMULACIÓN TEMPRANA · DE 5 A 36 MESES</span>
                            <span className="mt-1.5 block text-[22px] font-extrabold leading-tight md:text-[26px]">¿Tu bebé es más pequeño? Conoce Cinco Sentidos</span>
                        </span>
                        <span className="rounded-full bg-white px-[22px] py-3 font-bold text-indigo">
                            Ir a Cinco Sentidos →<span className="sr-only"> (se abre en una pestaña nueva)</span>
                        </span>
                    </a>
                </div>
            </section>

            {/* Preguntas frecuentes */}
            <section aria-labelledby="faq-titulo" className="px-[18px] pb-16 md:px-6">
                <div className="mx-auto max-w-[820px]">
                    <h2 id="faq-titulo" data-reveal className="mb-5 text-center text-[28px] font-extrabold leading-[1.2] md:text-4xl">Preguntas frecuentes</h2>
                    <div data-reveal>
                        <TerapiasFaq questions={questions} />
                    </div>
                </div>
            </section>

            {/* Cierre */}
            <section className="relative bg-cream px-6 pb-28 pt-20 text-center md:pb-40 md:pt-32">
                <Wave fill="fill-white" className="-top-px bottom-auto rotate-0" />
                <div data-reveal className="relative mx-auto max-w-[760px]">
                    <h2 className="text-[28px] font-extrabold leading-[1.15] md:text-[40px]">Niños que se comunican, exploran, aprenden y se relacionan mejor</h2>
                    <p className="mt-3.5 text-lg">Cuéntanos qué te preocupa y agenda su evaluación.</p>
                    <WhatsAppCTA message={TERAPIAS_MESSAGE} number={NUMBER} className="pulse-ring mt-6 whitespace-normal">
                        Agenda una evaluación por WhatsApp
                    </WhatsAppCTA>
                </div>
            </section>

            <ScrollReveal />
            <JsonLd
                data={[
                    breadcrumbJsonLd([
                        { name: "Inicio", path: "/" },
                        { name: "Terapias", path: "/terapias" },
                    ]),
                    faqJsonLd(questions),
                ]}
            />
        </>
    );
}
