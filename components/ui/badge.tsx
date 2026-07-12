import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
    "inline-flex items-center rounded-full border px-2.5 h-6 text-caption font-medium leading-none whitespace-nowrap transition-colors",
    {
        variants: {
            variant: {
                default: "border-transparent bg-primary-500 text-text-inverse",
                secondary:
                    "border-transparent bg-surface-alt text-text-primary",
                destructive: "border-transparent bg-danger text-text-inverse",
                outline: "border-border bg-transparent text-text-primary",
                brand: "border-primary-500/30 bg-primary-100 text-primary-700",
                remote: "border-primary-500/30 bg-primary-100 text-primary-700",
                provider: "border-border bg-surface-alt text-text-secondary",
                skill: "border-border bg-surface-alt text-text-primary hover:bg-surface-hover cursor-pointer",
                success: "border-transparent bg-success-bg text-success",
                warning: "border-transparent bg-warning-bg text-warning",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

export interface BadgeProps
    extends
        React.HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
    return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
    );
}

export { Badge, badgeVariants };
