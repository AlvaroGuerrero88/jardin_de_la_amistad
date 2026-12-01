"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

// Las páginas se generan al publicar la web, así que el año del servidor puede
// quedar antiguo. Aquí se reemplaza por el año actual del navegador.
export function CurrentYear({ serverYear }: { serverYear: number }) {
    const year = useSyncExternalStore(subscribe, getYear, () => serverYear);
    return <>{year}</>;
}
