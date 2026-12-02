"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

interface VideoCardProps {
    id: string;
    title: string;
    poster: string;
    className?: string;
    sizes: string;
}

// El video de YouTube solo se carga cuando la persona lo toca.
export function VideoCard({ id, title, poster, className, sizes }: VideoCardProps) {
    const [playing, setPlaying] = useState(false);

    return (
        <div className={cn("relative overflow-hidden rounded-3xl bg-cloud", className)}>
            {playing ? (
                <iframe
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
                    title={title}
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowFullScreen
                />
            ) : (
                <button type="button" onClick={() => setPlaying(true)} aria-label={`Ver video: ${title}`} className="group absolute inset-0">
                    <Image src={poster} alt={`Vista previa del video: ${title}`} fill sizes={sizes} className="object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-star text-ink transition-transform group-hover:scale-105">
                            <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                        </span>
                    </span>
                </button>
            )}
        </div>
    );
}
