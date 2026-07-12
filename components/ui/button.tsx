import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * shadcn-shaped Button, Meridian-styled.
 * All colors, radii, and motion come from Meridian tokens via the
 * compatibility layer in globals.css.
 */
const buttonVariants = cva(
    [
        "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium",
        "transition-[background,color,box-shadow,transform] duration-fast ease-out",
        "focus-visible:outline-none focus-visible:shadow-focus",
        "disabled:pointer-events-none disabled:opacity-50",
        "active:scale-[0.98]",
        "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
    ].join(" "),
    {
        variants: {
            variant: {
                default:
                    "bg-primary-500 text-text-inverse hover:bg-primary-600 active:bg-primary-700",
                destructive:
                    "bg-danger text-text-inverse hover:brightness-95 active:brightness-90",
                outline:
                    "border border-border bg-transparent text-text-primary hover:bg-surface-hover",
                secondary:
                    "bg-surface-alt text-text-primary hover:bg-surface-hover active:bg-divider",
                ghost: "bg-transparent text-text-primary hover:bg-surface-hover active:bg-surface-alt",
                link: "bg-transparent text-primary-500 underline-offset-4 hover:underline p-0 h-auto",
            },
            size: {
                default: "h-10 px-4 text-body rounded-md",
                sm: "h-8 px-3 text-small rounded-sm",
                lg: "h-12 px-6 text-body-lg rounded-md",
                icon: "h-10 w-10 rounded-md",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

export interface ButtonProps
    extends
        React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button";
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    },
);
Button.displayName = "Button";

export { Button, buttonVariants };
