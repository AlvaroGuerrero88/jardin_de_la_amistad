import Image from "next/image";
import Link from "next/link";
import { BookOpen, ChevronDown, ChevronRight, MapPin, Pencil, Backpack } from "lucide-react";
import { AgePicker } from "@/components/home/AgePicker";
import { Gallery } from "@/components/home/Gallery";
import { VideoCard } from "@/components/home/VideoCard";
import { Star } from "@/components/Star";
import { WhatsAppCTA } from "@/components/WhatsAppProvider";
import { buttonVariants } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { PROGRAMS } from "@/lib/programs";
import { SEDES, messageForPage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const VISIT_MESSAGE = "Hola, quiero agendar una visita para la Admisión 2027";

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
            {/* Portada */}
            <section className="bg-sun pt-16 md:pt-[72px]">
                <div className="mx-auto grid max-w-[1184px] lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-16">
                    <div className="relative lg:order-2">
                        <div className="relative h-[31svh] min-h-52 overflow-hidden rounded-b-[44px] md:h-[400px] lg:h-[480px] lg:rounded-[56px]">
                            <Image src="/philosophy.jpg" alt="Maestra abrazando a niños del Jardín de la Amistad" fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                        </div>
                        <Star className="absolute -bottom-9 right-5 w-20 lg:-bottom-10 lg:-left-12 lg:right-auto lg:w-32" />
                    </div>
                    <div className="flex flex-col gap-4 px-5 pb-10 pt-6 md:px-8 lg:px-0 lg:py-0">
                        <p className="font-bold">Admisión 2027 abierta</p>
                        <h1 className="max-w-[12em] text-[36px] font-semibold leading-[1.08] md:text-[52px]">Aquí los niños construyen, no memorizan</h1>
                        <p className="text-lg md:text-xl">Cuna y nido de 1 a 5 años en Miraflores y Surquillo.</p>
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <WhatsAppCTA message={VISIT_MESSAGE}>Agenda tu visita</WhatsAppCTA>
                            <a href="#programas" className={buttonVariants({ variant: "outline", size: "lg" })}>Ver programas</a>
                        </div>
                        <dl className="mt-2 grid grid-cols-3 gap-3 border-t border-[#E9D489] pt-4 lg:max-w-md">
                            {[["Desde 1991", "educando"], ["2 sedes", "en Lima"], ["1 a 5", "años"]].map(([value, label]) => (
                                <div key={value} className="flex flex-col">
                                    <dt className="order-2 text-sm">{label}</dt>
                                    <dd className="font-display text-lg font-semibold leading-tight sm:text-xl">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </section>

            {/* Edad, sede y mensaje listo */}
            <Section id="escribenos" className="scroll-mt-16">
                <h2 className="mb-2 text-[27px] font-semibold md:text-4xl">¿Qué edad tiene tu hijo?</h2>
                <p className="mb-6 text-soft">Elige y te preparamos el mensaje para la sede que prefieras.</p>
                <AgePicker />
            </Section>

            {/* Programas */}
            <Section id="programas" className="scroll-mt-16 pt-0 md:pt-0">
                <h2 className="mb-6 text-[27px] font-semibold md:text-4xl">Nuestros programas</h2>
                <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-6 lg:gap-5">
                    {PROGRAMS.map((program, index) => (
                        <li key={program.name} className={cn("reveal", index < 3 ? "lg:col-span-2" : "lg:col-span-3", index === 4 && "md:col-span-2 lg:col-span-3")}>
                            <Link href={program.href} className={cn("grid h-full grid-cols-[84px_minmax(0,1fr)_20px] items-center gap-4 rounded-[22px] p-3 lg:grid-cols-[112px_minmax(0,1fr)_20px] lg:p-4", program.card)}>
                                {program.image ? (
                                    <span className="relative block aspect-square overflow-hidden rounded-2xl">
                                        <Image src={program.image} alt={program.alt} fill sizes="112px" className="object-cover" />
                                    </span>
                                ) : (
                                    <span className="flex aspect-square items-center justify-center rounded-2xl bg-white"><Star className="w-14" /></span>
                                )}
                                <span>
                                    <span className="block font-display text-lg font-semibold leading-tight lg:text-xl">{program.name}</span>
                                    <span className={cn("block text-sm font-semibold", program.ageColor)}>{program.age}</span>
                                    <span className="block text-[15px] leading-snug">{program.text}</span>
                                </span>
                                <ChevronRight className="h-5 w-5" aria-hidden="true" />
                            </Link>
                        </li>
                    ))}
                </ul>
            </Section>

            {/* Por qué elegirnos */}
            <Section id="nosotros" className="scroll-mt-16 bg-sky-soft">
                <h2 className="mb-7 text-[27px] font-semibold md:text-4xl">Por qué elegirnos</h2>
                <ul className="grid gap-6 md:grid-cols-2 md:gap-x-12 md:gap-y-9">
                    {reasons.map((reason) => (
                        <li key={reason.title} className="reveal grid grid-cols-[40px_minmax(0,1fr)] gap-4">
                            <Star className="w-10" />
                            <div>
                                <h3 className="text-xl font-semibold">{reason.title}</h3>
                                <p className="max-w-[50ch] text-soft">{reason.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </Section>

            {/* Testimonios */}
            <Section className="bg-sun">
                <h2 className="mb-6 text-[27px] font-semibold md:text-4xl">Lo cuentan las familias</h2>
                <div role="region" aria-label="Testimonios de familias" tabIndex={0} className="-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-3 scroll-px-5 lg:mx-0 lg:grid lg:grid-cols-[1fr_1fr_1.25fr] lg:overflow-visible lg:px-0 lg:pb-0">
                    {videos.map((video) => (
                        <figure key={video.id} className="flex w-[74%] max-w-72 flex-none snap-start flex-col gap-3 lg:w-auto lg:max-w-none">
                            <VideoCard id={video.id} title={`Testimonio de ${video.name}`} poster={video.poster} sizes="(min-width: 1024px) 340px, 75vw" className="aspect-[4/5] w-full" />
                            <figcaption>
                                <p className="font-display text-xl font-semibold leading-tight">“{video.quote}”</p>
                                <p className="mt-1"><span className="font-semibold">{video.name}</span>, {video.role.charAt(0).toLowerCase() + video.role.slice(1)}</p>
                            </figcaption>
                        </figure>
                    ))}
                    <div className="contents lg:flex lg:flex-col lg:gap-4">
                        {testimonials.map((item) => (
                            <figure key={item.name} className="flex w-[80%] max-w-80 flex-none snap-start flex-col justify-between gap-4 rounded-3xl bg-white p-6 lg:w-auto lg:max-w-none lg:flex-1">
                                <blockquote>“{item.text}”</blockquote>
                                <figcaption><span className="block font-semibold">{item.name}</span><span className="text-sm text-soft">{item.role}</span></figcaption>
                            </figure>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Un día con nosotros */}
            <Section>
                <h2 className="mb-6 text-[27px] font-semibold md:text-4xl">Un día con nosotros</h2>
                <ol className="grid grid-cols-2 gap-x-5 gap-y-5 md:gap-x-10 lg:grid-cols-3">
                    {day.map((moment) => (
                        <li key={moment.title} className="border-t-2 border-star pt-3">
                            <h3 className="text-lg font-semibold">{moment.title}</h3>
                            <p className="text-soft">{moment.text}</p>
                        </li>
                    ))}
                </ol>

                <div className="mt-10 grid gap-8 rounded-[32px] bg-navy p-5 text-white md:p-10 lg:grid-cols-2 lg:gap-12">
                    <div>
                        <h3 className="text-2xl font-semibold md:text-3xl">Listos para leer, escribir y llegar a primaria</h3>
                        <ul className="mt-6 flex flex-col gap-5">
                            {learning.map((item) => (
                                <li key={item.title} className="grid grid-cols-[48px_minmax(0,1fr)] gap-4">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-star text-navy"><item.icon className="h-6 w-6" aria-hidden="true" /></span>
                                    <span>
                                        <span className="block font-display text-lg font-semibold">{item.title}</span>
                                        <span className="block text-white/85">{item.text}</span>
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="flex flex-col justify-center gap-5">
                        <VideoCard id="aMCu9PPvWzM" title="Nuestro enfoque de lectura y escritura" poster="/hero/hero4.jpg" sizes="(min-width: 1024px) 480px, 100vw" className="aspect-video w-full" />
                        <div className="flex flex-wrap items-center gap-5">
                            <span className="rounded-2xl bg-white p-3"><Image src="/images/active-learning-logo.png" alt="Proyecto educativo Active Learning" width={150} height={60} className="h-14 w-auto object-contain" /></span>
                            <Link href="/nido" className={buttonVariants({ size: "lg" })}>Conoce la metodología</Link>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Galería */}
            <Section className="pt-0 md:pt-0">
                <h2 className="mb-6 text-[27px] font-semibold md:text-4xl">Así se vive</h2>
                <Gallery />
            </Section>

            {/* Admisión */}
            <Section id="admision" className="scroll-mt-16 bg-sky-soft">
                <h2 className="mb-7 text-[27px] font-semibold md:text-4xl">Admisión en 4 pasos</h2>
                <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {steps.map((step, index) => (
                        <li key={step.title} className="grid grid-cols-[56px_minmax(0,1fr)] gap-4 content-start lg:grid-cols-1">
                            <span className="relative flex h-14 w-14 items-center justify-center">
                                <Star className="absolute inset-0 h-14 w-14" fillOnScroll />
                                <span className="relative top-0.5 font-display text-xl font-semibold">{index + 1}</span>
                            </span>
                            <div>
                                <h3 className="text-xl font-semibold">{step.title}</h3>
                                <p className="text-soft">{step.text}</p>
                                {step.href && <Link href={step.href} className="inline-flex min-h-11 items-center font-semibold underline">Ir a la ficha</Link>}
                            </div>
                        </li>
                    ))}
                </ol>
                <WhatsAppCTA message={messageForPage("/")} className="mt-8 w-full sm:w-auto">Empezar por WhatsApp</WhatsAppCTA>
            </Section>

            {/* Sedes */}
            <Section id="sedes" className="scroll-mt-16">
                <h2 className="mb-6 text-[27px] font-semibold md:text-4xl">Nuestras sedes</h2>
                <div className="grid gap-5 md:grid-cols-2">
                    {SEDES.map((sede) => (
                        <article key={sede.id} className="overflow-hidden rounded-3xl border border-line">
                            <div className="relative h-40 md:h-64"><Image src={sede.image} alt={`Fachada de la sede ${sede.name}`} fill sizes="(min-width: 768px) 550px, 100vw" className="object-cover" /></div>
                            <div className="flex flex-col gap-4 p-5 md:p-6">
                                <div>
                                    <h3 className="text-xl font-semibold">Sede {sede.name}</h3>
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
                <h2 className="mb-4 text-[27px] font-semibold md:text-4xl">Preguntas frecuentes</h2>
                <div className="max-w-3xl">
                    {questions.map((item) => (
                        <details key={item.q} className="group border-b border-line">
                            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold">
                                {item.q}
                                <ChevronDown className="h-5 w-5 flex-shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                            </summary>
                            <p className="max-w-[65ch] pb-5 text-soft">{item.a}</p>
                        </details>
                    ))}
                </div>
            </Section>

            {/* Cierre */}
            <Section className="bg-star">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-[32px] font-semibold leading-tight md:text-5xl">Ven a conocernos</h2>
                        <p className="mt-2 text-lg">Te atendemos de lunes a viernes, de 8:00 a. m. a 5:00 p. m.</p>
                    </div>
                    <WhatsAppCTA message={VISIT_MESSAGE}>Agenda tu visita</WhatsAppCTA>
                </div>
            </Section>
        </>
    );
}
