"use client";

import * as React from "react";
import { cn } from "./cn";
import { Avatar } from "./Avatar";

export interface NotificationItemProps extends React.HTMLAttributes<HTMLDivElement> {
    actorName?: string;
    actorAvatar?: string;
    icon?: React.ReactNode;
    timestamp: string;
    unread?: boolean;
    action?: React.ReactNode;
}

export function NotificationItem({
    actorName,
    actorAvatar,
    icon,
    timestamp,
    unread,
    action,
    children,
    className,
    ...rest
}: NotificationItemProps) {
    return (
        <div
            role="listitem"
            className={cn(
                "flex items-start gap-3 rounded-md px-3 py-2.5",
                "cursor-pointer transition-colors hover:bg-surface-hover",
                unread && "bg-info-bg/40",
                className,
            )}
            {...rest}
        >
            <div className="relative shrink-0">
                {actorName ? (
                    <Avatar src={actorAvatar} name={actorName} size="md" />
                ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100 text-primary-700">
                        {icon}
                    </div>
                )}
                {icon && actorName && (
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-text-inverse ring-2 ring-surface">
                        {icon}
                    </span>
                )}
            </div>

            <div className="min-w-0 flex-1">
                <div className="text-small text-text-primary">
                    {actorName && (
                        <span className="font-semibold">{actorName} </span>
                    )}
                    {children}
                </div>
                <div className="mt-0.5 text-caption text-text-secondary">
                    {timestamp}
                </div>
                {action && <div className="mt-2">{action}</div>}
            </div>

            {unread && (
                <span
                    aria-label="Unread"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary-500"
                />
            )}
        </div>
    );
}
