"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

/**
 * Meridian — Input
 *
 * Composable text input with support for:
 *  - leading/trailing adornments (icons, prefixes, chips)
 *  - error / success visual states
 *  - label + helper/error text via the Field wrapper below
 *
 * All states rely on tokens — never hardcode colors here.
 */

const inputVariants = cva(
    [
        "w-full bg-surface text-text-primary placeholder:text-text-disabled",
        "border transition-[border-color,box-shadow] duration-fast ease-out",
        "focus:outline-none focus-visible:shadow-focus",
        "disabled:bg-surface-alt disabled:text-text-disabled disabled:cursor-not-allowed",
    ].join(" "),
    {
        variants: {
            size: {
                sm: "h-8 px-3 text-small rounded-sm",
                md: "h-10 px-3 text-body rounded-md",
                lg: "h-12 px-4 text-body-lg rounded-md",
            },
            state: {
                default: "border-border focus:border-primary-500",
                error: "border-danger focus:border-danger",
                success: "border-success focus:border-success",
            },
        },
        defaultVariants: { size: "md", state: "default" },
    },
);

export interface InputProps
    extends
        Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
        VariantProps<typeof inputVariants> {
    leftAddon?: React.ReactNode;
    rightAddon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, size, state, leftAddon, rightAddon, ...rest }, ref) => {
        if (!leftAddon && !rightAddon) {
            return (
                <input
                    ref={ref}
                    className={cn(inputVariants({ size, state }), className)}
                    {...rest}
                />
            );
        }

        return (
            <div
                className={cn(
                    "relative flex items-center",
                    "rounded-md focus-within:shadow-focus",
                    size === "sm" && "rounded-sm",
                )}
            >
                {leftAddon && (
                    <span className="pointer-events-none absolute left-3 flex items-center text-icon">
                        {leftAddon}
                    </span>
                )}
                <input
                    ref={ref}
                    className={cn(
                        inputVariants({ size, state }),
                        "focus-visible:shadow-none",
                        leftAddon && "pl-9",
                        rightAddon && "pr-9",
                        className,
                    )}
                    {...rest}
                />
                {rightAddon && (
                    <span className="absolute right-3 flex items-center text-icon">
                        {rightAddon}
                    </span>
                )}
            </div>
        );
    },
);
Input.displayName = "Input";

/* ─────────────────────────────────────────────────────────
 * Field — label + helper/error wrapper
 * ─────────────────────────────────────────────────────── */

export interface FieldProps {
    label?: React.ReactNode;
    helper?: React.ReactNode;
    error?: React.ReactNode;
    required?: boolean;
    htmlFor?: string;
    children: React.ReactNode;
    className?: string;
}

export function Field({
    label,
    helper,
    error,
    required,
    htmlFor,
    children,
    className,
}: FieldProps) {
    const describedById = React.useId();
    return (
        <div className={cn("flex flex-col gap-1", className)}>
            {label && (
                <label
                    htmlFor={htmlFor}
                    className="text-small font-medium text-text-primary"
                >
                    {label}
                    {required && <span className="ml-0.5 text-danger">*</span>}
                </label>
            )}
            {children}
            {(error || helper) && (
                <p
                    id={describedById}
                    className={cn(
                        "text-caption",
                        error ? "text-danger" : "text-text-secondary",
                    )}
                >
                    {error ?? helper}
                </p>
            )}
        </div>
    );
}

export { inputVariants };
