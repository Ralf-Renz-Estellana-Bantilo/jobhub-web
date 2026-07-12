"use client";

import * as React from "react";
import { cn } from "./cn";

export interface SwitchProps extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "size"
> {
    label?: React.ReactNode;
    description?: React.ReactNode;
    size?: "sm" | "md";
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
    ({ className, label, description, size = "md", id, ...rest }, ref) => {
        const generatedId = React.useId();
        const inputId = id ?? generatedId;

        const track =
            size === "sm"
                ? "h-4 w-7 after:h-3 after:w-3 peer-checked:after:translate-x-3"
                : "h-6 w-11 after:h-5 after:w-5 peer-checked:after:translate-x-5";

        return (
            <label
                htmlFor={inputId}
                className={cn(
                    "group inline-flex cursor-pointer select-none items-start gap-3",
                    rest.disabled && "cursor-not-allowed opacity-60",
                    className,
                )}
            >
                <span className="relative inline-flex items-center">
                    <input
                        ref={ref}
                        id={inputId}
                        type="checkbox"
                        role="switch"
                        className="peer sr-only"
                        {...rest}
                    />
                    <span
                        aria-hidden="true"
                        className={cn(
                            "relative inline-block rounded-full bg-surface-alt",
                            "transition-colors duration-fast ease-out",
                            "peer-checked:bg-primary-500",
                            "peer-focus-visible:shadow-focus",
                            "after:absolute after:left-0.5 after:top-0.5 after:content-['']",
                            "after:rounded-full after:bg-surface after:shadow-sm",
                            "after:transition-transform after:duration-fast after:ease-out",
                            track,
                        )}
                    />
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
Switch.displayName = "Switch";
