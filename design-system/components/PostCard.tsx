"use client";

import * as React from "react";
import { cn } from "./cn";
import { Avatar } from "./Avatar";
import { Card } from "./Card";

/**
 * Meridian — PostCard
 *
 * Social feed card with header (author + timestamp), body (text + media),
 * reaction bar, and action row. Slot-based so the caller controls content.
 */

export interface PostAuthor {
    name: string;
    avatarSrc?: string;
    subtitle?: string;
}

export interface PostCardProps extends React.HTMLAttributes<HTMLElement> {
    author: PostAuthor;
    timestamp: string;
    actions?: React.ReactNode;
    media?: React.ReactNode;
    reactions?: React.ReactNode;
    footer?: React.ReactNode;
}

export function PostCard({
    author,
    timestamp,
    actions,
    media,
    reactions,
    footer,
    children,
    className,
    ...rest
}: PostCardProps) {
    return (
        <Card
            padding="none"
            elevation="sm"
            className={cn("overflow-hidden", className)}
            {...(rest as React.HTMLAttributes<HTMLDivElement>)}
        >
            <div className="flex items-start gap-3 p-4">
                <Avatar src={author.avatarSrc} name={author.name} size="md" />
                <div className="min-w-0 flex-1">
                    <div className="truncate text-body font-semibold text-text-primary">
                        {author.name}
                    </div>
                    <div className="text-caption text-text-secondary">
                        {author.subtitle ? `${author.subtitle} · ` : ""}
                        <time>{timestamp}</time>
                    </div>
                </div>
                {actions}
            </div>

            {children && (
                <div className="whitespace-pre-wrap px-4 pb-3 text-body text-text-primary">
                    {children}
                </div>
            )}

            {media && <div className="border-y border-divider">{media}</div>}

            {reactions && (
                <div className="border-b border-divider px-4 py-2 text-caption text-text-secondary">
                    {reactions}
                </div>
            )}

            {footer && (
                <div className="flex items-center justify-around p-1">
                    {footer}
                </div>
            )}
        </Card>
    );
}
