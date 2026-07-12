import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, ...props }, ref) => {
        return (
            <input
                type={type}
                ref={ref}
                className={cn(
                    "flex h-10 w-full rounded-md border border-border bg-surface px-3 py-2",
                    "text-body text-text-primary placeholder:text-text-disabled",
                    "transition-[border-color,box-shadow] duration-fast ease-out",
                    "focus:border-primary-500 focus:outline-none focus-visible:shadow-focus",
                    "disabled:cursor-not-allowed disabled:bg-surface-alt disabled:text-text-disabled",
                    "file:border-0 file:bg-transparent file:text-small file:font-medium",
                    className,
                )}
                {...props}
            />
        );
    },
);
Input.displayName = "Input";

export { Input };
