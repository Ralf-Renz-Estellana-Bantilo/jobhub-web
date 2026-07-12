"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "./cn";

/**
 * Meridian — Avatar
 *
 * Circular user representation with graceful fallback:
 *   1. If `src` provided and loads → show image
 *   2. Else if `name` provided → show initials
 *   3. Else → show neutral placeholder icon
 *
 * Group avatars via <AvatarGroup>.
 */

const avatarVariants = cva(
    "relative inline-flex items-center justify-center overflow-hidden rounded-full bg-surface-alt text-text-primary font-medium",
    {
        variants: {
            size: {
                xs: "h-6 w-6 text-caption",
                sm: "h-8 w-8 text-small",
                md: "h-10 w-10 text-body",
                lg: "h-12 w-12 text-body-lg",
                xl: "h-16 w-16 text-h4",
                "2xl": "h-24 w-24 text-h3",
            },
        },
        defaultVariants: { size: "md" },
    },
);

type Status = "online" | "offline" | "away" | "busy";

const statusColors: Record<Status, string> = {
    online: "bg-success",
    offline: "bg-text-disabled",
    away: "bg-warning",
    busy: "bg-danger",
};

export interface AvatarProps
    extends
        Omit<React.HTMLAttributes<HTMLSpanElement>, "children">,
        VariantProps<typeof avatarVariants> {
    src?: string;
    alt?: string;
    name?: string;
    status?: Status;
}

function getInitials(name: string) {
    return name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((n) => n[0]!.toUpperCase())
        .join("");
}

export const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(
    ({ className, size, src, alt, name, status, ...rest }, ref) => {
        const [loaded, setLoaded] = React.useState(true);
        const showImg = src && loaded;

        return (
            <span
                ref={ref}
                className={cn(avatarVariants({ size }), className)}
                {...rest}
            >
                {showImg ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={src}
                        alt={alt ?? name ?? "avatar"}
                        className="h-full w-full object-cover"
                        onError={() => setLoaded(false)}
                    />
                ) : name ? (
                    <span aria-hidden="true">{getInitials(name)}</span>
                ) : (
                    <svg
                        viewBox="0 0 24 24"
                        className="h-1/2 w-1/2 text-icon"
                        aria-hidden="true"
                    >
                        <path
                            d="M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4 0-8 2-8 6v2h16v-2c0-4-4-6-8-6z"
                            fill="currentColor"
                        />
                    </svg>
                )}
                {status && (
                    <span
                        aria-label={status}
                        className={cn(
                            "absolute bottom-0 right-0 h-1/4 w-1/4 rounded-full ring-2 ring-surface",
                            statusColors[status],
                        )}
                    />
                )}
            </span>
        );
    },
);
Avatar.displayName = "Avatar";

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    max?: number;
}

export function AvatarGroup({
    children,
    max = 4,
    className,
    ...rest
}: AvatarGroupProps) {
    const items = React.Children.toArray(children);
    const shown = items.slice(0, max);
    const overflow = items.length - shown.length;

    return (
        <div className={cn("flex -space-x-2", className)} {...rest}>
            {shown.map((child, i) => (
                <span key={i} className="rounded-full ring-2 ring-surface">
                    {child}
                </span>
            ))}
            {overflow > 0 && (
                <span className="rounded-full ring-2 ring-surface">
                    <Avatar name={`+${overflow}`} />
                </span>
            )}
        </div>
    );
}

export { avatarVariants };
