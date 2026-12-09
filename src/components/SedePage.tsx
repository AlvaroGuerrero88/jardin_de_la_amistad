import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, MapPin, Phone, Smile } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ScrollReveal } from "@/components/home/ScrollReveal";
import { Star } from "@/components/Star";
import { Wave } from "@/components/Wave";
import { WhatsAppCTA } from "@/components/WhatsAppProvider";
import { buttonVariants } from "@/components/ui/button";
import { PROGRAMS } from "@/lib/programs";
import { breadcrumbJsonLd, phoneE164 } from "@/lib/site";
import { SEDES, messageForPage } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

type Sede = (typeof SEDES)[number];

interface SedePageProps {
    sede: Sede;
    title: string;
    intro: string[];
    photoAlt: string;
}

const photos = [
    { src: "/images/nido/nido-1.jpg", alt: "Tres niñas sonrientes caminando de la mano en el salón" },
    { src: "/images/nido/nido-2.jpg", alt: "Niños del nido mostrando orgullosos sus pinturas de colores" },
    { src: "/cuna-painting.jpg", alt: "Bebés de cuna pintando con las manos sobre papel" },
];

const programs = PROGRAMS.filter((program) => program.href.startsWith("/"));

export function SedePage({ sede, title, intro, photoAlt }: SedePageProps) {
    const other = SEDES.find((item) => item.id !== sede.id)!;
    const message = messageForPage(sede.page);
    const info = [
        { icon: MapPin, label: "Dirección", content: <>{sede.street}, {sede.district}, Lima</> },
        {
            icon: Phone,
            label: sede.phones.length > 1 ? "Teléfonos" : "Teléfono",
            content: (
                <>
                    {sede.phones.map((phone, index) => (
                        <Fragment key={phone}>
                            {index > 0 && " · "}
                            <a href={`tel:${phoneE164(phone).replace(/\s/g, "")}`} className="font-bold underline underline-offset-4">{phone}</a>
                        </Fragment>
                    ))}
                </>
            ),
        },
        { icon: Clock, label: "Horario de atención", content: "Lunes a viernes, de 8:00 a. m. a 5:00 p. m." },
        { icon: Smile, label: "Edades", content: "Cuna de 1 a 2 años y nido de 3 a 5 años" },
    ];

    return (
        <>
            <JsonLd data={breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: `Sede ${sede.name}`, path: sede.page }])} />

            {/* Portada de la sede */}
            <section className="relative overflow-hidden bg-cream px-5 pb-20 pt-24 text-navy md:px-8 md:pb-36 md:pt-36">
                <Star className="float absolute right-[5%] top-28 hidden w-12 lg:block" />
                <div className="relative mx-auto grid max-w-[1184px] items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
                    <div>
                        <nav aria-label="Ruta" className="mb-4 text-sm text-soft">
                            <Link href="/" className="underline underline-offset-4 hover:text-navy">Inicio</Link> <span aria-hidden="true">/</span> Sede {sede.name}
                        </nav>
                        <p className="mb-3 inline-block rounded-xl bg-star px-4 py-1.5 font-bold">Sede {sede.name} · Cuna y nido</p>
                        <h1 className="text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.05]">{title}</h1>
                        <p className="mt-3 flex items-center gap-2 text-lg font-semibold md:text-xl"><MapPin className="h-5 w-5 flex-shrink-0" aria-hidden="true" />{sede.address}</p>
                        {intro.map((paragraph) => (
                            <p key={paragraph} className="mt-4 max-w-[60ch] text-lg text-soft">{paragraph}</p>
                        ))}
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <WhatsAppCTA secondary message={message} number={sede.whatsapp}>Escribir a la sede {sede.name}</WhatsAppCTA>
                            <a href={sede.map} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", size: "lg" })}>Cómo llegar</a>
                        </div>
                    </div>
                    <div className="relative mx-2 md:mx-auto md:w-full md:max-w-[540px]">
                        <div aria-hidden="true" className="absolute -inset-1 translate-x-3 translate-y-4 -rotate-3 rounded-[2.5rem] bg-star md:translate-x-5 md:translate-y-6" />
                        <div className="relative aspect-[3/2] rotate-2 overflow-hidden rounded-[2.5rem] border-[6px] border-white shadow-2xl">
                            <Image src={sede.image} alt={photoAlt} fill priority sizes="(min-width: 1024px) 540px, 100vw" className="object-cover" />
                        </div>
                    </div>
                </div>
                <Wave fill="fill-white" />
            </section>

            {/* Datos y mapa */}
            <section aria-labelledby="visita" className="px-5 py-14 md:px-8 md:py-24">
                <div className="mx-auto grid max-w-[1184px] gap-10 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h2 id="visita" data-reveal className="text-[27px] font-bold md:text-4xl">Visítanos</h2>
                        <p data-reveal className="mt-2 text-lg text-soft">Recorre la sede, conoce a las maestras y resuelve tus dudas antes de decidir.</p>
                        <dl className="mt-7 flex flex-col gap-5">
                            {info.map((item) => (
                                <div key={item.label} data-reveal className="grid grid-cols-[48px_minmax(0,1fr)] gap-4">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-200 text-navy"><item.icon className="h-6 w-6" aria-hidden="true" /></span>
                                    <div>
                                        <dt className="font-bold">{item.label}</dt>
                                        <dd className="text-soft">{item.content}</dd>
                                    </div>
                                </div>
                            ))}
                        </dl>
                    </div>
                    <div data-reveal className="min-h-80 overflow-hidden rounded-3xl border-2 border-yellow-200 bg-cloud shadow-sm">
                        <iframe src={sede.embed} title={`Mapa de la sede ${sede.name}, ${sede.address}`} className="h-full min-h-80 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
                    </div>
                </div>
            </section>

            {/* Programas */}
            <section aria-labelledby="programas" className="relative bg-cloud px-5 py-20 md:px-8 md:py-36">
                <Wave fill="fill-white" className="-top-px bottom-auto rotate-0" />
                <div className="relative mx-auto max-w-[1184px]">
                    <h2 id="programas" data-reveal className="text-[27px] font-bold md:text-center md:text-4xl">Programas en la sede {sede.name}</h2>
                    <p data-reveal className="mb-7 mt-2 text-lg text-soft md:mb-12 md:text-center">Escríbenos para confirmar horarios y vacantes de cada grupo.</p>
                    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
                        {programs.map((program, index) => (
                            <li key={program.name} data-reveal style={{ "--delay": `${index * 100}ms` } as React.CSSProperties}>
                                <Link href={program.href} className={cn("group flex h-full items-center gap-4 rounded-[2rem] border-2 p-4 shadow-sm transition-[transform,box-shadow,background-color] duration-500 hover:-translate-y-1 hover:shadow-lg motion-reduce:transform-none lg:flex-col lg:p-7 lg:text-center", program.card)}>
                                    <span className={cn("flex h-14 w-14 flex-none items-center justify-center rounded-full", program.iconBg)}><program.icon className="h-7 w-7" aria-hidden="true" /></span>
                                    <span className="flex-1">
                                        <span className="block text-lg font-bold">{program.name}</span>
                                        <span className={cn("block text-sm font-bold", program.ageColor)}>{program.age}</span>
                                        <span className="mt-1 block leading-snug">{program.text}</span>
                                    </span>
                                    <ArrowRight className="h-5 w-5 flex-none transition-transform group-hover:translate-x-1 motion-reduce:transform-none" aria-hidden="true" />
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <Wave fill="fill-white" />
            </section>

            {/* Fotos */}
            <section aria-labelledby="fotos" className="px-5 py-14 md:px-8 md:py-24">
                <div className="mx-auto max-w-[1184px]">
                    <h2 id="fotos" data-reveal className="mb-6 text-[27px] font-bold md:mb-10 md:text-center md:text-4xl">Así aprenden nuestros niños</h2>
                    <ul className="grid gap-4 sm:grid-cols-3">
                        {photos.map((photo, index) => (
                            <li key={photo.src} data-reveal style={{ "--delay": `${index * 100}ms` } as React.CSSProperties} className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-md">
                                <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 640px) 380px, 100vw" className="object-cover" />
                            </li>
                        ))}
                    </ul>
                    <p data-reveal className="mt-8 text-center text-lg">
                        ¿Te queda más cerca {other.district}?{" "}
                        <Link href={other.page} className="font-bold underline decoration-star decoration-[3px] underline-offset-4">Conoce la sede {other.name}</Link>
                    </p>
                </div>
            </section>

            {/* Cierre */}
            <section className="relative overflow-hidden bg-butter px-5 pb-24 pt-20 md:px-8 md:pb-40 md:pt-36">
                <Wave fill="fill-white" className="-top-px bottom-auto rotate-0" />
                <Star className="float absolute right-[5%] top-24 hidden w-10 lg:block" />
                <div data-reveal className="relative mx-auto flex max-w-[1120px] flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-[32px] font-bold leading-tight md:text-5xl">Ven a conocer la sede {sede.name}</h2>
                        <p className="mt-2 text-lg">{sede.address}. Lunes a viernes, de 8:00 a. m. a 5:00 p. m.</p>
                    </div>
                    <WhatsAppCTA message={message} number={sede.whatsapp}>Agenda tu visita</WhatsAppCTA>
                </div>
            </section>
            <ScrollReveal />
        </>
    );
}
