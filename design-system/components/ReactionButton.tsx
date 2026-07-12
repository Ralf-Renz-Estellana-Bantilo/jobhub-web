"use client";

import * as React from "react";
import { cn } from "./cn";

/**
 * Meridian — ReactionButton
 *
 * Toggle button used in social contexts (like/comment/share). When `active`,
 * the color shifts to primary. Emits a subtle scale animation on toggle.
 */

export interface ReactionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    active?: boolean;
    icon: React.ReactNode;
    label: string;
    count?: number;
    activeColor?: "primary" | "danger" | "success";
}

const activeColorMap = {
    primary: "text-primary-500",
    danger: "text-danger",
    success: "text-success",
};

export function ReactionButton({
    active,
    icon,
    label,
    count,
    activeColor = "primary",
    className,
    ...rest
}: ReactionButtonProps) {
    return (
        <button
            type="button"
            aria-pressed={active}
            className={cn(
                "inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-md px-3",
                "text-small font-medium transition-colors duration-fast ease-out",
                "hover:bg-surface-hover focus-visible:shadow-focus focus-visible:outline-none",
                active ? activeColorMap[activeColor] : "text-text-secondary",
                className,
            )}
            {...rest}
        >
            <span
                aria-hidden="true"
                className={cn(
                    "inline-flex transition-transform duration-fast",
                    active && "scale-110",
                )}
            >
                {icon}
            </span>
            <span>{label}</span>
            {typeof count === "number" && count > 0 && (
                <span className="text-text-secondary">· {count}</span>
            )}
        </button>
    );
}
