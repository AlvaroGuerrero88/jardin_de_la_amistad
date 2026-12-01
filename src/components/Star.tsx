import { cn } from "@/lib/utils";

// La estrella redondeada del logo.
export function Star({ className, fillOnScroll = false }: { className?: string; fillOnScroll?: boolean }) {
    return (
        <svg className={cn("block", className)} viewBox="0 0 100 100" aria-hidden="true">
            <path
                className={fillOnScroll ? "star-fill" : undefined}
                d="M50 14 61 38 88 42 68 60 73 87 50 74 27 87 32 60 12 42 39 38Z"
                fill="#FDBF01"
                stroke="#FDBF01"
                strokeWidth="16"
                strokeLinejoin="round"
                style={{ paintOrder: "stroke" }}
            />
        </svg>
    );
}
