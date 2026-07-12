"use client";

import * as React from "react";
import { cn } from "./cn";

/**
 * Meridian — Radio
 *
 * Individual <Radio> item and a lightweight <RadioGroup> context wrapper
 * that wires up a shared `name` + `value` prop.
 */

type RadioGroupCtx = {
    name?: string;
    value?: string;
    onChange?: (v: string) => void;
};

const RadioGroupContext = React.createContext<RadioGroupCtx | null>(null);

export interface RadioGroupProps {
    name?: string;
    value?: string;
    onValueChange?: (v: string) => void;
    children: React.ReactNode;
    className?: string;
    orientation?: "vertical" | "horizontal";
}

export function RadioGroup({
    name,
    value,
    onValueChange,
    children,
    className,
    orientation = "vertical",
}: RadioGroupProps) {
    return (
        <RadioGroupContext.Provider
            value={{ name, value, onChange: onValueChange }}
        >
            <div
                role="radiogroup"
                className={cn(
                    "flex gap-3",
                    orientation === "vertical"
                        ? "flex-col"
                        : "flex-row flex-wrap",
                    className,
                )}
            >
                {children}
            </div>
        </RadioGroupContext.Provider>
    );
}

export interface RadioProps extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "type" | "size"
> {
    label?: React.ReactNode;
    description?: React.ReactNode;
    value: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
    (
        {
            className,
            label,
            description,
            id,
            value,
            checked,
            onChange,
            ...rest
        },
        ref,
    ) => {
        const generatedId = React.useId();
        const inputId = id ?? generatedId;
        const ctx = React.useContext(RadioGroupContext);

        const isChecked = ctx ? ctx.value === value : checked;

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
                        ref={ref}
                        id={inputId}
                        type="radio"
                        className="peer sr-only"
                        name={ctx?.name ?? rest.name}
                        value={value}
                        checked={isChecked}
                        onChange={(e) => {
                            onChange?.(e);
                            if (ctx?.onChange) ctx.onChange(value);
                        }}
                        {...rest}
                    />
                    <span
                        aria-hidden="true"
                        className={cn(
                            "h-5 w-5 rounded-full border border-border bg-surface",
                            "transition-colors duration-fast ease-out",
                            "peer-checked:border-primary-500",
                            "peer-focus-visible:shadow-focus",
                            "peer-hover:border-primary-500",
                        )}
                    />
                    <span
                        aria-hidden="true"
                        className={cn(
                            "pointer-events-none absolute h-2.5 w-2.5 rounded-full bg-primary-500",
                            "scale-75 opacity-0 transition duration-fast ease-out",
                            "peer-checked:scale-100 peer-checked:opacity-100",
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
Radio.displayName = "Radio";
