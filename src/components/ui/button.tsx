import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-base font-bold transition-[transform,background-color,color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 active:scale-[.98] motion-reduce:transform-none disabled:pointer-events-none disabled:opacity-50",
    {
        variants: {
            variant: {
                // Coral con texto oscuro (el blanco sobre coral no se lee bien): navegar dentro del sitio
                default: "bg-coral text-ink shadow-md hover:bg-[#FF9068] hover:shadow-lg",
                // Verde: siempre abre WhatsApp
                whatsapp: "bg-whatsapp text-white shadow-md hover:bg-whatsapp-dark hover:shadow-lg",
                destructive: "bg-red-700 text-white hover:bg-red-800",
                outline: "border-2 border-coral bg-white text-coral-dark hover:bg-orange-50",
                secondary:
                    "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                ghost: "hover:bg-accent hover:text-accent-foreground",
                link: "text-primary underline-offset-4 hover:underline",
            },
            size: {
                default: "min-h-12 px-6 py-2",
                sm: "min-h-11 px-4 text-sm",
                lg: "min-h-13 px-8 py-2 text-[17px]",
                icon: "h-11 w-11",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, children, ...props }, ref) => {
        const classes = cn(buttonVariants({ variant, size, className }))

        // Con asChild, el elemento hijo (por ejemplo, un enlace) es el botón completo.
        if (asChild && React.isValidElement<{ className?: string }>(children)) {
            return React.cloneElement(children, {
                ...props,
                className: cn(classes, children.props.className),
            })
        }

        return (
            <button className={classes} ref={ref} {...props}>
                {children}
            </button>
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
