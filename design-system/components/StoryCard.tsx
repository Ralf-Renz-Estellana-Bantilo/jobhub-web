"use client";

import * as React from "react";
import { cn } from "./cn";
import { Avatar } from "./Avatar";

/**
 * Meridian — StoryCard
 *
 * The tall, image-backed card used in social story rails. Optionally shows a
 * ringed avatar in the top-left (author) and a label at the bottom.
 */

export interface StoryCardProps extends React.HTMLAttributes<HTMLButtonElement> {
    backgroundSrc?: string;
    authorName?: string;
    authorAvatar?: string;
    label?: React.ReactNode;
    seen?: boolean;
    createStory?: boolean;
}

export function StoryCard({
    backgroundSrc,
    authorName,
    authorAvatar,
    label,
    seen,
    createStory,
    className,
    ...rest
}: StoryCardProps) {
    return (
        <button
            type="button"
            className={cn(
                "relative h-44 w-28 shrink-0 overflow-hidden rounded-lg",
                "focus-visible:shadow-focus focus-visible:outline-none",
                "group",
                className,
            )}
            {...rest}
        >
            {backgroundSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={backgroundSrc}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-normal ease-out group-hover:scale-105"
                />
            ) : (
                <div className="absolute inset-0 bg-gradient-to-b from-primary-400 to-primary-700" />
            )}
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 to-transparent" />

            <div className="absolute left-2 top-2">
                {createStory ? (
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-primary-500 shadow-md">
                        <svg
                            viewBox="0 0 24 24"
                            className="h-5 w-5"
                            aria-hidden="true"
                        >
                            <path
                                d="M12 5v14M5 12h14"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                            />
                        </svg>
                    </div>
                ) : (
                    <span
                        className={cn(
                            "inline-block rounded-full p-0.5",
                            seen ? "bg-text-disabled" : "bg-primary-500",
                        )}
                    >
                        <span className="block rounded-full bg-surface p-0.5">
                            <Avatar
                                src={authorAvatar}
                                name={authorName}
                                size="xs"
                            />
                        </span>
                    </span>
                )}
            </div>

            <div className="absolute bottom-2 left-2 right-2 text-left text-caption font-semibold text-text-inverse drop-shadow">
                {label ?? (createStory ? "Create story" : authorName)}
            </div>
        </button>
    );
}
