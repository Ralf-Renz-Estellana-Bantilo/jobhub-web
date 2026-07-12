"use client";

import * as React from "react";
import { cn } from "./cn";

/**
 * Meridian — Tooltip
 *
 * CSS-only positioning; wrap any focusable element:
 *   <Tooltip content="Save">
 *     <Button size="icon-md">…</Button>
 *   </Tooltip>
 *
 * For collision detection, swap the internals for `@radix-ui/react-tooltip`
 * behind this same API.
 */

type Side = "top" | "right" | "bottom" | "left";

const sideStyles: Record<Side, string> = {
    top: "bottom-full left-1/2 -translate-x-1/2 mb-2",
    right: "left-full top-1/2 -translate-y-1/2 ml-2",
    bottom: "top-full left-1/2 -translate-x-1/2 mt-2",
    left: "right-full top-1/2 -translate-y-1/2 mr-2",
};

export interface TooltipProps {
    content: React.ReactNode;
    side?: Side;
    delay?: number;
    children: React.ReactElement;
    className?: string;
}

export function Tooltip({
    content,
    side = "top",
    delay = 150,
    children,
    className,
}: TooltipProps) {
    const [visible, setVisible] = React.useState(false);
    const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const show = () => {
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setVisible(true), delay);
    };
    const hide = () => {
        if (timer.current) clearTimeout(timer.current);
        setVisible(false);
    };

    return (
        <span
            className="relative inline-flex"
            onMouseEnter={show}
            onMouseLeave={hide}
            onFocus={show}
            onBlur={hide}
        >
            {children}
            {visible && (
                <span
                    role="tooltip"
                    className={cn(
                        "pointer-events-none absolute z-tooltip whitespace-nowrap",
                        "rounded-sm bg-text-primary px-2 py-1 text-caption text-text-inverse shadow-md",
                        "animate-fade-in",
                        sideStyles[side],
                        className,
                    )}
                >
                    {content}
                </span>
            )}
        </span>
    );
}
