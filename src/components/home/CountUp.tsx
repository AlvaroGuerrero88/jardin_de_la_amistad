"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1600;

// El número final viene en el HTML; la cuenta es solo visual.
export function CountUp({ from = 0, to }: { from?: number; to: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const [value, setValue] = useState(to);

    useEffect(() => {
        const element = ref.current;
        if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let timer = 0;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) {
                    setValue(from);
                    return;
                }
                observer.disconnect();
                // Se mide por reloj: si el navegador se salta cuadros, igual llega al número final.
                const start = Date.now();
                timer = window.setInterval(() => {
                    const progress = Math.min((Date.now() - start) / DURATION, 1);
                    setValue(Math.round(from + (to - from) * (1 - (1 - progress) ** 3)));
                    if (progress === 1) window.clearInterval(timer);
                }, 33);
            },
            { rootMargin: "0px 0px -10% 0px" }
        );
        observer.observe(element);
        return () => {
            observer.disconnect();
            window.clearInterval(timer);
        };
    }, [from, to]);

    return (
        <span ref={ref}>
            <span className="sr-only">{to}</span>
            <span aria-hidden="true" className="tabular-nums">{value}</span>
        </span>
    );
}
