import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionProps {
    children: ReactNode;
    className?: string;
    id?: string;
}

export function Section({ children, className, id }: SectionProps) {
    return (
        <section id={id} className={cn("py-10 md:py-20 px-5 md:px-8", className)}>
            <div className="max-w-[1120px] mx-auto">{children}</div>
        </section>
    );
}
