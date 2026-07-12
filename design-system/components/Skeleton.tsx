import * as React from "react";
import { cn } from "./cn";

/**
 * Meridian — Skeleton
 *
 * Shimmer loading placeholder. Pair with `aria-hidden` when combined with a
 * proper `role="status"` on the parent.
 */

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    circle?: boolean;
    height?: number | string;
    width?: number | string;
}

export function Skeleton({
    className,
    circle,
    height,
    width,
    style,
    ...rest
}: SkeletonProps) {
    return (
        <div
            aria-hidden="true"
            style={{ height, width, ...style }}
            className={cn(
                "relative overflow-hidden bg-surface-alt",
                circle ? "rounded-full" : "rounded-md",
                "before:absolute before:inset-0 before:content-['']",
                "before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent",
                "before:animate-shimmer",
                className,
            )}
            {...rest}
        />
    );
}

export function SkeletonText({
    lines = 3,
    className,
}: {
    lines?: number;
    className?: string;
}) {
    return (
        <div className={cn("space-y-2", className)}>
            {Array.from({ length: lines }).map((_, i) => (
                <Skeleton
                    key={i}
                    height="0.85rem"
                    className={cn(i === lines - 1 && "w-3/4")}
                />
            ))}
        </div>
    );
}
