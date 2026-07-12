"use client";

import * as React from "react";
import { cn } from "./cn";
import { Avatar } from "./Avatar";

/**
 * Meridian — ChatBubble
 *
 * Messenger-style bubble. `side="mine"` = right-aligned primary bubble;
 * `side="theirs"` = left-aligned surface bubble with optional avatar.
 */

export interface ChatBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
    side: "mine" | "theirs";
    authorName?: string;
    authorAvatar?: string;
    showAvatar?: boolean;
    timestamp?: string;
    status?: "sent" | "delivered" | "read";
    tail?: boolean;
}

const statusLabel = {
    sent: "Sent",
    delivered: "Delivered",
    read: "Seen",
};

export function ChatBubble({
    side,
    authorName,
    authorAvatar,
    showAvatar,
    timestamp,
    status,
    tail = true,
    children,
    className,
    ...rest
}: ChatBubbleProps) {
    const mine = side === "mine";
    return (
        <div
            className={cn(
                "flex items-end gap-2",
                mine ? "justify-end" : "justify-start",
                className,
            )}
            {...rest}
        >
            {!mine && showAvatar && (
                <Avatar src={authorAvatar} name={authorName} size="xs" />
            )}
            {!mine && !showAvatar && <div className="w-6" aria-hidden="true" />}

            <div className="flex max-w-[75%] flex-col gap-0.5">
                <div
                    className={cn(
                        "break-words px-3 py-2 text-body leading-snug",
                        mine
                            ? "bg-primary-500 text-text-inverse"
                            : "bg-surface-alt text-text-primary",
                        "rounded-2xl",
                        mine
                            ? tail
                                ? "rounded-br-sm"
                                : ""
                            : tail
                              ? "rounded-bl-sm"
                              : "",
                    )}
                >
                    {children}
                </div>
                {(timestamp || status) && (
                    <div
                        className={cn(
                            "text-caption text-text-secondary",
                            mine ? "text-right" : "text-left",
                        )}
                    >
                        {timestamp}{" "}
                        {status && mine && <span>· {statusLabel[status]}</span>}
                    </div>
                )}
            </div>
        </div>
    );
}
