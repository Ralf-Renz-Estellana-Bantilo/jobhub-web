import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

/**
 * Meridian — Card
 *
 * A neutral container primitive. Use `interactive` for clickable card links
 * (raises on hover, has a focus ring).
 */

const cardVariants = cva(
    "bg-surface text-text-primary rounded-lg border border-border transition-shadow duration-fast ease-out",
    {
        variants: {
            elevation: {
                flat: "shadow-none",
                sm: "shadow-sm",
                md: "shadow-md",
                lg: "shadow-lg",
            },
            interactive: {
                true: "hover:shadow-md focus-visible:shadow-focus focus-visible:outline-none cursor-pointer",
                false: "",
            },
            padding: {
                none: "",
                sm: "p-3",
                md: "p-4",
                lg: "p-6",
            },
        },
        defaultVariants: { elevation: "sm", interactive: false, padding: "md" },
    },
);

export interface CardProps
    extends
        React.HTMLAttributes<HTMLDivElement>,
        VariantProps<typeof cardVariants> {}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, elevation, interactive, padding, ...rest }, ref) => (
        <div
            ref={ref}
            className={cn(
                cardVariants({ elevation, interactive, padding }),
                className,
            )}
            {...rest}
        />
    ),
);
Card.displayName = "Card";

export function CardHeader({
    className,
    ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                "flex flex-col gap-1 border-b border-divider pb-3",
                className,
            )}
            {...rest}
        />
    );
}

export function CardTitle({
    className,
    ...rest
}: React.HTMLAttributes<HTMLHeadingElement>) {
    return (
        <h3
            className={cn("text-h4 font-semibold text-text-primary", className)}
            {...rest}
        />
    );
}

export function CardDescription({
    className,
    ...rest
}: React.HTMLAttributes<HTMLParagraphElement>) {
    return (
        <p
            className={cn("text-small text-text-secondary", className)}
            {...rest}
        />
    );
}

export function CardBody({
    className,
    ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
    return <div className={cn("py-3", className)} {...rest} />;
}

export function CardFooter({
    className,
    ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            className={cn(
                "flex items-center justify-end gap-2 border-t border-divider pt-3",
                className,
            )}
            {...rest}
        />
    );
}

export { cardVariants };
