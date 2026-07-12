"use client";

import * as React from "react";
import { cn } from "./cn";

/**
 * Meridian — Checkbox
 *
 * Renders a real <input type="checkbox"> hidden behind a styled box so it
 * remains accessible to screen readers and form libraries without extra work.
 */

export interface CheckboxProps extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "size"
> {
    label?: React.ReactNode;
    description?: React.ReactNode;
    indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
    ({ className, label, description, indeterminate, id, ...rest }, ref) => {
        const generatedId = React.useId();
        const inputId = id ?? generatedId;

        const innerRef = React.useRef<HTMLInputElement | null>(null);
        React.useImperativeHandle(
            ref,
            () => innerRef.current as HTMLInputElement,
        );

        React.useEffect(() => {
            if (innerRef.current)
                innerRef.current.indeterminate = !!indeterminate;
        }, [indeterminate]);

        return (
            <label
                htmlFor={inputId}
                className={cn(
                    "group inline-flex cursor-pointer select-none items-start gap-2",
                    rest.disabled && "cursor-not-allowed opacity-60",
                    className,
                )}
            >
                <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center">
                    <input
                        ref={innerRef}
                        id={inputId}
                        type="checkbox"
                        className="peer sr-only"
                        {...rest}
                    />
                    <span
                        aria-hidden="true"
                        className={cn(
                            "h-5 w-5 rounded-sm border border-border bg-surface",
                            "transition-colors duration-fast ease-out",
                            "peer-checked:border-primary-500 peer-checked:bg-primary-500",
                            "peer-indeterminate:border-primary-500 peer-indeterminate:bg-primary-500",
                            "peer-focus-visible:shadow-focus",
                            "peer-hover:border-primary-500",
                        )}
                    />
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className={cn(
                            "pointer-events-none absolute h-4 w-4 text-text-inverse",
                            "opacity-0 peer-checked:opacity-100",
                        )}
                    >
                        <path
                            d="M3.5 8.5l3 3 6-7"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </span>

                {(label || description) && (
                    <span className="flex flex-col leading-tight">
                        {label && (
                            <span className="text-body text-text-primary">
                                {label}
                            </span>
                        )}
                        {description && (
                            <span className="text-caption text-text-secondary">
                                {description}
                            </span>
                        )}
                    </span>
                )}
            </label>
        );
    },
);
Checkbox.displayName = "Checkbox";
