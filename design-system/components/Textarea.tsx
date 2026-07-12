"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

const textareaVariants = cva(
    [
        "w-full bg-surface text-text-primary placeholder:text-text-disabled",
        "border rounded-md px-3 py-2 text-body",
        "transition-[border-color,box-shadow] duration-fast ease-out",
        "focus:outline-none focus-visible:shadow-focus",
        "disabled:bg-surface-alt disabled:text-text-disabled disabled:cursor-not-allowed",
        "resize-y min-h-[80px]",
    ].join(" "),
    {
        variants: {
            state: {
                default: "border-border focus:border-primary-500",
                error: "border-danger focus:border-danger",
                success: "border-success focus:border-success",
            },
        },
        defaultVariants: { state: "default" },
    },
);

export interface TextareaProps
    extends
        React.TextareaHTMLAttributes<HTMLTextAreaElement>,
        VariantProps<typeof textareaVariants> {}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, state, ...rest }, ref) => (
        <textarea
            ref={ref}
            className={cn(textareaVariants({ state }), className)}
            {...rest}
        />
    ),
);
Textarea.displayName = "Textarea";
