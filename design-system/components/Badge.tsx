import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

const badgeVariants = cva(
    "inline-flex items-center gap-1 rounded-full font-medium leading-none whitespace-nowrap",
    {
        variants: {
            variant: {
                neutral: "bg-surface-alt text-text-primary",
                primary: "bg-primary-100 text-primary-700",
                success: "bg-success-bg text-success",
                warning: "bg-warning-bg text-warning",
                danger: "bg-danger-bg text-danger",
                info: "bg-info-bg text-info",
                outline: "border border-border text-text-primary",
            },
            size: {
                sm: "h-5 px-2 text-caption",
                md: "h-6 px-2.5 text-small",
                lg: "h-7 px-3 text-small",
            },
        },
        defaultVariants: { variant: "neutral", size: "md" },
    },
);

export interface BadgeProps
    extends
        React.HTMLAttributes<HTMLSpanElement>,
        VariantProps<typeof badgeVariants> {
    dot?: boolean;
}

export function Badge({
    className,
    variant,
    size,
    dot,
    children,
    ...rest
}: BadgeProps) {
    return (
        <span
            className={cn(badgeVariants({ variant, size }), className)}
            {...rest}
        >
            {dot && (
                <span
                    className="h-1.5 w-1.5 rounded-full bg-current"
                    aria-hidden="true"
                />
            )}
            {children}
        </span>
    );
}

export { badgeVariants };
