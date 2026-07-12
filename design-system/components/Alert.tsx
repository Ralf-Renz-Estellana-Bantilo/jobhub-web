"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

const alertVariants = cva(
    "relative flex gap-3 rounded-md border p-4 text-body",
    {
        variants: {
            variant: {
                info: "bg-info-bg    border-info    text-text-primary",
                success: "bg-success-bg border-success text-text-primary",
                warning: "bg-warning-bg border-warning text-text-primary",
                danger: "bg-danger-bg  border-danger  text-text-primary",
                neutral: "bg-surface-alt border-border text-text-primary",
            },
        },
        defaultVariants: { variant: "info" },
    },
);

const IconByVariant: Record<
    NonNullable<VariantProps<typeof alertVariants>["variant"]>,
    React.ReactNode
> = {
    info: (
        <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-info"
            aria-hidden="true"
        >
            <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            />
            <path
                d="M12 8v.01M12 11v5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    ),
    success: (
        <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-success"
            aria-hidden="true"
        >
            <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            />
            <path
                d="M8 12l3 3 5-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    ),
    warning: (
        <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-warning"
            aria-hidden="true"
        >
            <path
                d="M12 3l10 18H2L12 3z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path
                d="M12 10v4M12 17v.01"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    ),
    danger: (
        <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 text-danger"
            aria-hidden="true"
        >
            <circle
                cx="12"
                cy="12"
                r="9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
            />
            <path
                d="M9 9l6 6M15 9l-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    ),
    neutral: null,
};

export interface AlertProps
    extends
        Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
        VariantProps<typeof alertVariants> {
    title?: React.ReactNode;
    icon?: React.ReactNode;
    onClose?: () => void;
}

export function Alert({
    className,
    variant = "info",
    title,
    icon,
    onClose,
    children,
    ...rest
}: AlertProps) {
    const chosenIcon = icon ?? IconByVariant[variant ?? "info"];

    return (
        <div
            role="alert"
            className={cn(alertVariants({ variant }), className)}
            {...rest}
        >
            {chosenIcon && <div className="mt-0.5 shrink-0">{chosenIcon}</div>}
            <div className="flex-1 space-y-1">
                {title && (
                    <div className="font-semibold text-text-primary">
                        {title}
                    </div>
                )}
                <div className="text-small text-text-secondary">{children}</div>
            </div>
            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    className="-m-1 ml-2 inline-flex h-8 w-8 items-center justify-center rounded-sm text-icon hover:bg-surface-hover focus-visible:shadow-focus focus-visible:outline-none"
                    aria-label="Dismiss"
                >
                    <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4"
                        aria-hidden="true"
                    >
                        <path
                            d="M6 6l12 12M18 6L6 18"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>
            )}
        </div>
    );
}

export { alertVariants };
