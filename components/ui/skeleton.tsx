import { cn } from "@/lib/utils";

/**
 * shadcn-shaped Skeleton, restyled with Meridian shimmer.
 * Uses the `shimmer` keyframe from the design-system Tailwind preset.
 */
function Skeleton({
    className,
    ...props
}: React.HTMLAttributes<HTMLDivElement>) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                "relative overflow-hidden rounded-md bg-surface-alt",
                "before:absolute before:inset-0 before:content-['']",
                "before:bg-gradient-to-r before:from-transparent before:via-white/30 before:to-transparent",
                "before:animate-shimmer",
                className,
            )}
            {...props}
        />
    );
}

export { Skeleton };
