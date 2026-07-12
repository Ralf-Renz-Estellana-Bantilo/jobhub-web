"use client";

import * as React from "react";
import { cn } from "./cn";
import { Avatar } from "./Avatar";

export interface CommentProps extends React.HTMLAttributes<HTMLDivElement> {
    authorName: string;
    authorAvatar?: string;
    timestamp: string;
    onReply?: () => void;
    onLike?: () => void;
    likes?: number;
    replies?: React.ReactNode;
}

export function Comment({
    authorName,
    authorAvatar,
    timestamp,
    onReply,
    onLike,
    likes = 0,
    replies,
    children,
    className,
    ...rest
}: CommentProps) {
    return (
        <div className={cn("flex gap-2", className)} {...rest}>
            <Avatar src={authorAvatar} name={authorName} size="sm" />
            <div className="min-w-0 flex-1">
                <div className="inline-block max-w-full rounded-lg bg-surface-alt px-3 py-2">
                    <div className="text-small font-semibold text-text-primary">
                        {authorName}
                    </div>
                    <div className="break-words text-small text-text-primary">
                        {children}
                    </div>
                </div>
                <div className="mt-1 flex items-center gap-3 pl-3 text-caption text-text-secondary">
                    {onLike && (
                        <button
                            type="button"
                            onClick={onLike}
                            className="font-semibold transition-colors hover:text-text-primary"
                        >
                            Like
                        </button>
                    )}
                    {onReply && (
                        <button
                            type="button"
                            onClick={onReply}
                            className="font-semibold transition-colors hover:text-text-primary"
                        >
                            Reply
                        </button>
                    )}
                    <span>{timestamp}</span>
                    {likes > 0 && (
                        <span className="ml-auto inline-flex items-center gap-1">
                            <span aria-hidden="true">👍</span> {likes}
                        </span>
                    )}
                </div>
                {replies && <div className="mt-2 space-y-2">{replies}</div>}
            </div>
        </div>
    );
}
