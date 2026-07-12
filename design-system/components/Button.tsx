"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

/**
 * Meridian — Button
 *
 * Variants:  primary | secondary | ghost | outline | danger | success
 * Sizes:     sm | md | lg | icon-sm | icon-md | icon-lg
 * States:    default, hover, active, focus-visible, disabled, loading
 *
 * a11y:
 *  - Loading state exposes `aria-busy` and disables pointer events.
 *  - Icon-only buttons must receive `aria-label`.
 *  - Focus ring uses the token `--shadow-focus`.
 */

const buttonVariants = cva(
    [
        "relative inline-flex items-center justify-center gap-2 whitespace-nowrap",
        "font-medium select-none",
        "transition-[background,color,box-shadow,transform] duration-fast ease-out",
        "focus-visible:outline-none focus-visible:shadow-focus",
        "disabled:pointer-events-none disabled:opacity-50",
        "active:scale-[0.98]",
    ].join(" "),
    {
        variants: {
            variant: {
                primary: [
                    "bg-primary-500 text-text-inverse",
                    "hover:bg-primary-600 active:bg-primary-700",
                ].join(" "),
                secondary: [
                    "bg-surface-alt text-text-primary",
                    "hover:bg-surface-hover active:bg-divider",
                ].join(" "),
                ghost: [
                    "bg-transparent text-text-primary",
                    "hover:bg-surface-hover active:bg-surface-alt",
                ].join(" "),
                outline: [
                    "bg-transparent text-text-primary border border-border",
                    "hover:bg-surface-hover active:bg-surface-alt",
                ].join(" "),
                danger: [
                    "bg-danger text-text-inverse",
                    "hover:brightness-95 active:brightness-90",
                ].join(" "),
                success: [
                    "bg-success text-text-inverse",
                    "hover:brightness-95 active:brightness-90",
                ].join(" "),
                link: [
                    "bg-transparent text-primary-500 underline-offset-4",
                    "hover:underline p-0 h-auto",
                ].join(" "),
            },
            size: {
                sm: "h-8 px-3 text-small rounded-sm",
                md: "h-10 px-4 text-body rounded-md",
                lg: "h-12 px-6 text-body-lg rounded-md",
                "icon-sm": "h-8 w-8 rounded-sm",
                "icon-md": "h-10 w-10 rounded-md",
                "icon-lg": "h-12 w-12 rounded-md",
            },
            fullWidth: {
                true: "w-full",
                false: "",
            },
        },
        defaultVariants: {
            variant: "primary",
            size: "md",
            fullWidth: false,
        },
    },
);

export interface ButtonProps
    extends
        React.ButtonHTMLAttributes<HTMLButtonElement>,
        VariantProps<typeof buttonVariants> {
    loading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant,
            size,
            fullWidth,
            loading = false,
            leftIcon,
            rightIcon,
            disabled,
            children,
            type = "button",
            ...rest
        },
        ref,
    ) => {
        return (
            <button
                ref={ref}
                type={type}
                aria-busy={loading || undefined}
                disabled={disabled || loading}
                className={cn(
                    buttonVariants({ variant, size, fullWidth }),
                    className,
                )}
                {...rest}
            >
                {loading && (
                    <span
                        aria-hidden="true"
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <Spinner
                            size={size === "sm" || size === "icon-sm" ? 14 : 16}
                        />
                    </span>
                )}
                <span
                    className={cn(
                        "inline-flex items-center gap-2",
                        loading && "opacity-0",
                    )}
                >
                    {leftIcon}
                    {children}
                    {rightIcon}
                </span>
            </button>
        );
    },
);
Button.displayName = "Button";

function Spinner({ size = 16 }: { size?: number }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            className="animate-spin"
        >
            <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="3"
            />
            <path
                d="M22 12a10 10 0 0 1-10 10"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
            />
        </svg>
    );
}

export { buttonVariants };
