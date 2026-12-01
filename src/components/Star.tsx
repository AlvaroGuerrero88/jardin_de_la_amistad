import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

// La estrella redondeada del logo.
interface StarProps {
    className?: string;
    style?: CSSProperties;
    color?: string;
    fillOnScroll?: boolean;
}

export function Star({ className, style, color = "#FDBF01", fillOnScroll = false }: StarProps) {
    return (
        <svg className={cn("block", className)} style={style} viewBox="0 0 100 100" aria-hidden="true">
            <path
                className={fillOnScroll ? "star-fill" : undefined}
                d="M50 14 61 38 88 42 68 60 73 87 50 74 27 87 32 60 12 42 39 38Z"
                fill={color}
                stroke={color}
                strokeWidth="16"
                strokeLinejoin="round"
                style={{ paintOrder: "stroke" }}
            />
        </svg>
    );
}
