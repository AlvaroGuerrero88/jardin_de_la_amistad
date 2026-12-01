import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronDown, MapPin, Pencil, Backpack } from "lucide-react";
import type { CSSProperties } from "react";
import { AgePicker } from "@/components/home/AgePicker";
import { CountUp } from "@/components/home/CountUp";
import { Gallery } from "@/components/home/Gallery";
import { HeroSlides } from "@/components/home/HeroSlides";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { VideoCard } from "@/components/home/VideoCard";
import { Star } from "@/components/Star";
import { Wave } from "@/components/Wave";
import { WhatsAppCTA } from "@/components/WhatsAppProvider";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { PROGRAMS } from "@/lib/programs";
import { SEDES, messageForPage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const VISIT_MESSAGE = "Hola, quiero agendar una visita para la Admisión 2027";

// Retraso de las animaciones en cadena.
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

const reasons = [
    { title: "Aprendizaje activo", text: "Con nuestro proyecto Active Learning, los niños exploran, preguntan y descubren." },
    { title: "Desde 1991", text: "Acompañamos a las familias en los primeros años de sus hijos." },
    { title: "Maestras especializadas", text: "Guías en primera infancia que observan, escuchan y preparan cada experiencia." },
    { title: "Puertas abiertas", text: "Comunicación cercana y un espacio siempre abierto para las familias." },
];

const videos = [
    { id: "nR2scZifC3w", quote: "Un lugar de amor y arte", name: "Gabriela", role: "Mamá de Salvador y Agustina", poster: "/images/testimonials/gabriela.jpg" },
    { id: "OkSEvd61_xc", quote: "Un lugar de puertas abiertas", name: "Marilyn", role: "Mamá de Leticia", poster: "/images/testimonials/marilyn.jpg" },
];

const testimonials = [
    { text: "Dejar a mi bebé fue difícil, pero ver lo feliz que sale cada día me da total tranquilidad. Las misses son un amor.", name: "María P.", role: "Mamá de Lucas (1 año)" },
    { text: "La estimulación que recibe es increíble. Ha avanzado muchísimo en su motricidad y lenguaje.", name: "Carlos R.", role: "Papá de Sofía (1.5 años)" },
    { text: "Me encanta la comunicación constante. Siempre sé cómo estuvo mi hijo y qué actividades realizó.", name: "Ana L.", role: "Mamá de Mateo (2 años)" },
];

const day = [
    { title: "Asamblea", text: "Conversamos, cantamos y contamos cómo nos sentimos." },
    { title: "Proyectos", text: "Ciencia, arte, lógica y juego en sectores." },
    { title: "Inglés y música", text: "Canciones, ritmo e historias." },
    { title: "Refrigerio", text: "Una pausa para compartir con los amigos." },
    { title: "Movimiento", text: "Psicomotricidad y juego al aire libre." },
    { title: "Cuento y cierre", text: "Lectura y calma antes de volver a casa." },
];

const learning = [
    { icon: BookOpen, title: "Lectura", text: "Lectura en voz alta y biblioteca en cada sede. Así nace el gusto por los libros." },
    { icon: Pencil, title: "Escritura", text: "Descubren letras y sonidos jugando, y escriben para comunicar algo de verdad." },
    { icon: Backpack, title: "Preparación para primaria", text: "Autonomía, pensamiento matemático y seguridad para dar el siguiente paso." },
];

const steps = [
    { title: "Escríbenos", text: "Cuéntanos la edad de tu hijo y la sede que prefieres." },
    { title: "Visítanos", text: "Recorre el nido y conoce a las maestras." },
    { title: "Confirma tu vacante", text: "Te contamos los requisitos para separar su lugar." },
    { title: "Completa la ficha", text: "Llénala en línea, imprímela y preséntala en secretaría.", href: "/ficha-inscripcion" },
];

const questions = [
    { q: "¿Desde qué edad reciben niños?", a: "En cuna, de 1 a 2 años, y en nido, de 3 a 5. Para bebés desde los 5 meses tenemos Estimulación Temprana." },
    { q: "¿Dónde están las sedes?", a: "En Miraflores (General Suárez 1310) y en Surquillo (Las Palomas 213)." },
    { q: "¿Cuáles son los horarios y costos?", a: "Dependen de la edad, el programa y la sede. Escríbenos por WhatsApp y te contamos." },
    { q: "¿Tienen horario por la tarde?", a: "Sí. After School va de 1:00 a 4:30 p. m., con juego acompañado, talleres creativos y dinámicas de grupo." },
    { q: "¿Cómo aprenden a leer y escribir?", a: "Con un enfoque socioconstructivista y funcional: usan la lectura y la escritura en situaciones reales, con juegos de lenguaje y conciencia fonológica." },
    { q: "¿Puedo visitar el nido antes de matricular?", a: "Sí. Escríbenos por WhatsApp para agendar tu visita a la sede que prefieras." },
];

export default function Home() {
    return (
        <>
            {/* Portada a pantalla completa */}
            <section className="relative h-[calc(100svh-72px)] min-h-[540px] overflow-hidden bg-night text-white md:h-svh md:min-h-[640px]">
                <HeroSlides />
                <Star className="float absolute right-[7%] top-[20%] z-10 hidden w-16 md:block" />
                <Star className="float absolute right-[16%] top-[15%] z-10 hidden w-7 md:block" style={delay(-2500)} />
                <Star className="float absolute right-[4%] top-[38%] z-10 hidden w-9 md:block" style={delay(-4500)} />
                <div className="relative z-10 mx-auto flex h-full max-w-[1344px] flex-col 2xl:max-w-[1600px] justify-end px-5 pb-14 md:px-8 md:pb-32">
                    <p className="hero-enter mb-3 self-start rounded-xl bg-white px-4 py-1.5 font-bold text-coral-dark shadow-2xl md:mb-5 md:px-6 md:py-2 md:text-xl">Admisión 2027 abierta</p>
                    <h1 className="hero-enter max-w-[11em] text-[clamp(2.25rem,5.6vw,5.5rem)] font-bold leading-[1.04]" style={delay(80)}>
                        Aquí los niños <span className="text-coral-light">construyen</span>, no memorizan
                    </h1>
                    <p className="hero-enter mt-3 text-lg md:mt-5 md:text-2xl" style={delay(160)}>Cuna y nido de 1 a 5 años en Miraflores y Surquillo</p>
                    <div className="hero-enter mt-5 flex flex-col gap-3 sm:flex-row md:mt-8" style={delay(240)}>
                        <WhatsAppCTA message={VISIT_MESSAGE} className="md:min-h-15 md:px-10 md:text-xl">Agenda tu visita</WhatsAppCTA>
                        <a href="#programas" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mr-12 border-white text-ink sm:mr-0 md:min-h-15 md:px-10 md:text-xl")}>Ver programas</a>
                    </div>
                </div>
                <Wave fill="fill-white" accent="fill-coral" className="z-10" />
            </section>

            {/* Cifras */}
            <section aria-label="El nido en cifras" className="px-5 pt-6 md:px-8 md:pt-10">
                <ul className="mx-auto grid max-w-[1000px] grid-cols-3 gap-3 text-center">
                    <li>
                        <p className="text-sm text-soft md:text-lg">Desde</p>
                        <p className="text-[32px] font-bold leading-tight text-coral-dark md:text-7xl"><CountUp from={1950} to={1991} /></p>
                        <p className="text-sm text-soft md:text-lg">educando con amor</p>
                    </li>
                    <li>
                        <p className="text-sm text-soft md:text-lg">Tenemos</p>
                        <p className="text-[32px] font-bold leading-tight text-coral-dark md:text-7xl"><CountUp to={2} /> sedes</p>
                        <p className="text-sm text-soft md:text-lg">Miraflores y Surquillo</p>
                    </li>
                    <li>
                        <p className="text-sm text-soft md:text-lg">Para niños de</p>
                        <p className="text-[32px] font-bold leading-tight text-coral-dark md:text-7xl">1 a <CountUp to={5} /></p>
                        <p className="text-sm text-soft md:text-lg">años</p>
                    </li>
                </ul>
            </section>

            {/* Edad, sede y mensaje listo */}
            <Section id="escribenos" className="scroll-mt-16">
                <div data-reveal className="relative lg:rounded-[3rem] lg:border-2 lg:border-orange-100 lg:bg-peach lg:p-14">
                    <h2 data-reveal className="mb-2 text-[27px] font-bold md:text-4xl">¿Qué edad tiene tu hijo?</h2>
                    <p className="mb-6 text-soft lg:text-lg">Elige y te preparamos el mensaje para la sede que prefieras.</p>
                    <AgePicker />
                </div>
            </Section>

            {/* Programas */}
            <section id="programas" className="relative scroll-mt-16 overflow-hidden px-5 pb-14 md:px-8 md:pb-28">
                <div aria-hidden="true" className="blob absolute -left-[5%] top-20 h-64 w-64 rounded-full bg-pink-100 opacity-70 mix-blend-multiply blur-3xl md:h-80 md:w-80" />
                <div aria-hidden="true" className="blob absolute -right-[5%] top-40 h-72 w-72 rounded-full bg-yellow-100 opacity-70 mix-blend-multiply blur-3xl md:h-96 md:w-96" style={delay(-5000)} />
                <div aria-hidden="true" className="blob absolute bottom-10 left-[20%] h-80 w-80 rounded-full bg-blue-100 opacity-70 mix-blend-multiply blur-3xl md:h-96 md:w-96" style={delay(-9000)} />
                <Star className="float absolute left-[5%] top-12 hidden w-12 lg:block" />
                <Star className="float absolute right-[7%] top-6 hidden w-16 lg:block" style={delay(-3500)} />
                <div className="relative mx-auto max-w-[1344px]">
                    <p data-reveal className="mb-1 text-sm font-bold uppercase tracking-wider text-coral-dark md:text-center">Descubre nuestro mundo</p>
                    <h2 data-reveal className="text-[27px] font-bold md:text-center md:text-5xl">Nuestros programas</h2>
                    <p data-reveal className="mb-6 mt-2 text-soft md:mb-14 md:text-center md:text-xl">Un espacio pensado para cada etapa de tu pequeño.</p>
                    <ul className="grid gap-3 md:grid-cols-6 md:gap-5 xl:grid-cols-5">
                        {PROGRAMS.map((program, index) => (
                            <li key={program.name} data-reveal style={delay(index * 110)} className={cn("xl:col-span-1", index < 3 ? "md:col-span-2" : "md:col-span-3")}>
                                <Link href={program.href} className={cn("group grid h-full grid-cols-[64px_minmax(0,1fr)_20px] items-center gap-4 rounded-[2rem] border-2 p-4 shadow-sm transition-[transform,box-shadow,background-color] duration-500 ease-out hover:-translate-y-2 hover:shadow-xl motion-reduce:transform-none md:flex md:flex-col md:gap-0 md:px-5 md:py-9 md:text-center", program.card)}>
                                    <span className={cn("flex h-16 w-16 flex-none items-center justify-center rounded-full shadow-inner transition-transform duration-500 ease-out group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transform-none md:mb-6 md:h-24 md:w-24", program.iconBg)}>
                                        <program.icon className="h-8 w-8 md:h-11 md:w-11" aria-hidden="true" />
                                    </span>
                                    <span className="md:flex md:flex-1 md:flex-col md:items-center">
                                        <span className="block text-lg font-bold leading-tight md:text-2xl">{program.name}</span>
                                        <span className={cn("block text-sm font-bold md:my-4 md:rounded-full md:bg-white/80 md:px-4 md:py-1 md:shadow-sm", program.ageColor)}>{program.age}</span>
                                        <span className="block text-[15px] leading-snug md:text-base">{program.text}</span>
                                    </span>
                                    <span className="flex items-center gap-2 font-bold md:mt-6">
                                        <span className="hidden md:inline">Ver detalles</span>
                                        <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
                                    </span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Nuestra esencia */}
            <section id="nosotros" className="relative scroll-mt-16 overflow-hidden bg-muted px-5 pb-20 pt-20 md:px-8 md:pb-40 md:pt-40">
                <Wave fill="fill-white" className="-top-px bottom-auto rotate-0" />
                <Star className="float absolute right-[5%] top-36 hidden w-14 lg:block" style={delay(-2000)} />
                <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-2 lg:gap-24">
                    <div data-reveal="left" className="relative mx-2 md:mx-auto md:w-full md:max-w-[560px]">
                        <div aria-hidden="true" className="blob absolute -left-10 -top-10 h-40 w-40 rounded-full bg-sky-soft blur-xl" />
                        <div aria-hidden="true" className="blob absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-coral/60 blur-xl" style={delay(-6000)} />
                        <div aria-hidden="true" className="absolute -inset-1 translate-x-3 translate-y-4 -rotate-3 rounded-[2.5rem] bg-coral md:translate-x-5 md:translate-y-6 md:rounded-[3rem]" />
                        <div className="relative aspect-[4/3] rotate-2 overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-2xl transition-transform duration-700 ease-out hover:rotate-0 motion-reduce:transition-none md:rounded-[3rem] md:border-8">
                            <Image src="/images/nido/nido-1.jpg" alt="Tres niñas de la mano en el salón" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                        </div>
                    </div>
                    <div>
                        <p data-reveal="right" className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-coral-dark"><Star className="w-6" /> Nuestra esencia</p>
                        <h2 data-reveal="right" className="text-[30px] font-bold leading-tight md:text-5xl">
                            Creemos en el poder de la <span className="text-coral-dark underline decoration-[#7DBBE6] decoration-wavy decoration-[3px] underline-offset-[6px]">amistad</span> y el juego
                        </h2>
                        <p data-reveal="right" className="mt-5 text-lg text-soft">Cada niño es un universo único. Abrazamos su curiosidad natural y fomentamos su autonomía con experiencias que se viven.</p>
                        <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                            {reasons.map((reason, index) => (
                                <li key={reason.title} data-reveal style={delay(index * 110)} className="grid grid-cols-[32px_minmax(0,1fr)] gap-3 rounded-2xl border border-white bg-white/60 p-4 shadow-sm">
                                    <Star className="w-8" />
                                    <div>
                                        <h3 className="text-xl font-bold">{reason.title}</h3>
                                        <p className="text-soft">{reason.text}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <Wave fill="fill-peach" />
            </section>

            {/* Testimonios */}
            <Section className="relative overflow-hidden bg-peach">
                <Star className="float absolute right-[6%] top-10 hidden w-14 lg:block" />
                <h2 data-reveal className="mb-6 text-[27px] font-bold md:mb-12 md:text-center md:text-5xl">Lo cuentan las familias</h2>
                <div role="region" aria-label="Testimonios de familias" tabIndex={0} className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-3 scroll-px-5 lg:mx-0 lg:grid lg:grid-cols-[1fr_1fr_1.25fr] lg:overflow-visible lg:px-0 lg:pb-0">
                    {videos.map((video, index) => (
                        <figure key={video.id} data-reveal style={delay(index * 120)} className="flex w-[74%] max-w-72 flex-none snap-start flex-col gap-3 lg:w-auto lg:max-w-none">
                            <VideoCard id={video.id} title={`Testimonio de ${video.name}`} poster={video.poster} sizes="(min-width: 1024px) 340px, 75vw" className="aspect-[4/5] w-full" />
                            <figcaption>
                                <p className="text-xl font-bold leading-tight">“{video.quote}”</p>
                                <p className="mt-1"><span className="font-bold">{video.name}</span>, {video.role.charAt(0).toLowerCase() + video.role.slice(1)}</p>
                            </figcaption>
                        </figure>
                    ))}
                    <div className="contents lg:flex lg:flex-col lg:gap-4">
                        {testimonials.map((item, index) => (
                            <figure key={item.name} data-reveal="right" style={delay(index * 120)} className="flex w-[80%] max-w-80 flex-none snap-start flex-col justify-between gap-4 rounded-3xl bg-white p-6 shadow-sm lg:w-auto lg:max-w-none lg:flex-1">
                                <blockquote>“{item.text}”</blockquote>
                                <figcaption><span className="block font-bold">{item.name}</span><span className="text-sm text-soft">{item.role}</span></figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Un día con nosotros */}
            <Section>
                <h2 data-reveal className="mb-6 text-[27px] font-bold md:mb-12 md:text-center md:text-5xl">Un día con nosotros</h2>
                <ol className="grid grid-cols-2 gap-x-5 gap-y-5 md:gap-x-10 lg:grid-cols-3">
                    {day.map((moment, index) => (
                        <li key={moment.title} data-reveal style={delay((index % 3) * 100)} className="border-t-4 border-coral pt-3">
                            <h3 className="text-lg font-bold">{moment.title}</h3>
                            <p className="text-soft">{moment.text}</p>
                        </li>
                    ))}
                </ol>

                <div data-reveal className="mt-10 grid gap-8 rounded-[2rem] border-2 border-orange-100 bg-peach p-5 md:rounded-[3rem] md:p-12 lg:grid-cols-2 lg:gap-12">
                    <div>
                        <h3 className="text-2xl font-bold md:text-3xl">Listos para leer, escribir y llegar a primaria</h3>
                        <ul className="mt-6 flex flex-col gap-5">
                            {learning.map((item) => (
                                <li key={item.title} className="grid grid-cols-[48px_minmax(0,1fr)] gap-4">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-200 text-orange-800"><item.icon className="h-6 w-6" aria-hidden="true" /></span>
                                    <span>
                                        <span className="block text-lg font-bold">{item.title}</span>
                                        <span className="block text-soft">{item.text}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="flex flex-col justify-center gap-5">
                        <div className="relative mx-1">
                            <div aria-hidden="true" className="absolute -inset-2 -rotate-2 rounded-[2rem] bg-coral/40 md:-inset-3" />
                            <div aria-hidden="true" className="absolute -inset-2 rotate-2 rounded-[2rem] bg-yellow-300/50 md:-inset-3" />
                            <VideoCard id="aMCu9PPvWzM" title="Nuestro enfoque de lectura y escritura" poster="/hero/hero4.jpg" sizes="(min-width: 1024px) 480px, 100vw" className="aspect-video w-full border-4 border-white shadow-2xl" />
                        </div>
                        <div className="mt-3 flex flex-wrap items-center gap-5">
                            <span className="rounded-2xl bg-white p-3"><Image src="/images/active-learning-logo.png" alt="Proyecto educativo Active Learning" width={150} height={60} className="h-14 w-auto object-contain" /></span>
                            <Link href="/nido" className={buttonVariants({ size: "lg" })}>Conoce la metodología</Link>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Galería */}
            <Section className="pt-0 md:pt-0">
                <h2 data-reveal className="mb-6 text-[27px] font-bold md:mb-12 md:text-center md:text-5xl">Así se vive</h2>
                <div data-reveal><Gallery /></div>
            </Section>

            {/* Admisión */}
            <Section id="admision" className="relative scroll-mt-16 bg-blue-50 pt-20 pb-20 md:pt-36 md:pb-36">
                <Wave fill="fill-white" className="-top-px bottom-auto rotate-0" />
                <Wave fill="fill-white" />
                <h2 data-reveal className="mb-7 text-[27px] font-bold md:mb-12 md:text-center md:text-5xl">Admisión en 4 pasos</h2>
                <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {steps.map((step, index) => (
                        <li key={step.title} data-reveal style={delay(index * 120)} className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 content-start lg:grid-cols-1">
                            <span className="relative flex h-14 w-14 items-center justify-center">
                                <Star className="absolute inset-0 h-14 w-14" fillOnScroll />
                                <span className="relative top-0.5 text-xl font-bold">{index + 1}</span>
                            </span>
                            <div>
                                <h3 className="text-xl font-bold">{step.title}</h3>
                                <p className="text-soft">{step.text}</p>
                                {step.href && <Link href={step.href} className="inline-flex min-h-11 items-center font-bold underline">Ir a la ficha</Link>}
                            </div>
                        </li>
                    ))}
                </ol>
                <WhatsAppCTA message={messageForPage("/")} className="mt-8 w-full sm:w-auto md:mx-auto md:mt-12 md:flex md:w-fit">Empezar por WhatsApp</WhatsAppCTA>
            </Section>

            {/* Sedes */}
            <Section id="sedes" className="scroll-mt-16">
                <h2 data-reveal className="mb-6 text-[27px] font-bold md:mb-12 md:text-center md:text-5xl">Nuestras sedes</h2>
                <div className="grid gap-5 md:grid-cols-2">
                    {SEDES.map((sede, index) => (
                        <article key={sede.id} data-reveal={index === 0 ? "left" : "right"} className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg transition-shadow hover:shadow-xl">
                            <div className="relative h-40 overflow-hidden md:h-72"><Image src={sede.image} alt={`Fachada de la sede ${sede.name}`} fill sizes="(min-width: 768px) 550px, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none" /></div>
                            <div className="flex flex-col gap-4 p-5 md:p-6">
                                <div>
                                    <h3 className="text-xl font-bold">Sede {sede.name}</h3>
                                    <p className="flex items-center gap-2 text-soft"><MapPin className="h-5 w-5 flex-shrink-0" aria-hidden="true" />{sede.address}</p>
                                </div>
                                <a href={sede.map} target="_blank" rel="noopener noreferrer" aria-label={`Cómo llegar a la sede ${sede.name}`} className={buttonVariants({ variant: "outline" })}>Cómo llegar</a>
                            </div>
                        </article>
                    ))}
                </div>
            </Section>

            {/* Preguntas frecuentes */}
            <Section id="preguntas" className="scroll-mt-16 pt-0 md:pt-0">
                <h2 data-reveal className="mb-4 text-[27px] font-bold md:mb-12 md:text-center md:text-5xl">Preguntas frecuentes</h2>
                <div className="mx-auto max-w-3xl">
                    {questions.map((item) => (
                        <details key={item.q} className="group border-b border-line">
                            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-bold">
                                {item.q}
                                <ChevronDown className="h-5 w-5 flex-shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                            </summary>
                            <p className="max-w-[65ch] pb-5 text-soft">{item.a}</p>
                        </details>
                    ))}
                </div>
            </Section>

            {/* Cierre */}
            <Section className="relative overflow-hidden bg-coral pt-20 md:pt-36">
                <Wave fill="fill-white" className="-top-px bottom-auto rotate-0" />
                <Star color="#ffffff" className="float absolute bottom-8 left-[46%] hidden w-16 lg:block" />
                <Star color="#ffffff" className="float absolute right-[4%] top-24 hidden w-9 lg:block" style={delay(-3000)} />
                <div data-reveal className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-[32px] font-bold leading-tight md:text-5xl">Ven a conocernos</h2>
                        <p className="mt-2 text-lg">Te atendemos de lunes a viernes, de 8:00 a. m. a 5:00 p. m.</p>
                    </div>
                    <WhatsAppCTA message={VISIT_MESSAGE}>Agenda tu visita</WhatsAppCTA>
                </div>
            </Section>
            <ScrollReveal />
        </>
    );
}
