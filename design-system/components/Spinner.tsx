import * as React from "react";
import { cn } from "./cn";

export interface SpinnerProps extends React.SVGAttributes<SVGSVGElement> {
    size?: number;
    label?: string;
}

export function Spinner({
    size = 20,
    label = "Loading",
    className,
    ...rest
}: SpinnerProps) {
    return (
        <svg
            role="status"
            aria-label={label}
            viewBox="0 0 24 24"
            width={size}
            height={size}
            className={cn("animate-spin text-primary-500", className)}
            {...rest}
        >
            <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeOpacity="0.25"
                strokeWidth="3"
                fill="none"
            />
            <path
                d="M22 12a10 10 0 0 1-10 10"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    );
}
