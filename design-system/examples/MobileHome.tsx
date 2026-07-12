"use client";

import * as React from "react";
import {
    Avatar,
    Badge,
    Card,
    Input,
    PostCard,
    ReactionButton,
    StoryCard,
} from "../components";

/**
 * Example — MobileHome
 *
 * Mobile-first pattern. Sticky top app-bar + bottom nav, feed in between.
 * Layout constrained to ~420px so it can be embedded in mobile mockups.
 */

const bottomNav = [
    { label: "Home", icon: "🏠", active: true },
    { label: "Watch", icon: "▶️" },
    { label: "Market", icon: "🛍️" },
    { label: "Alerts", icon: "🔔", badge: 3 },
    { label: "Menu", icon: "☰" },
];

const stories = [
    { name: "Create", createStory: true },
    { name: "Grace", seen: false },
    { name: "Ada", seen: true },
    { name: "Alan", seen: false },
];

function LikeIcon() {
    return (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d="M12 21s-7-4.5-9.5-9.1C.8 8 3 4 6.5 4c1.9 0 3.4 1 4.5 2.6C12.1 5 13.6 4 15.5 4 19 4 21.2 8 21.5 11.9 19 16.5 12 21 12 21z" />
        </svg>
    );
}
function CommentIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
        >
            <path d="M4 6h16v10H8l-4 4V6z" />
        </svg>
    );
}
function ShareIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7" />
            <path d="M16 6l-4-4-4 4M12 2v13" />
        </svg>
    );
}

export default function MobileHome() {
    return (
        <div className="mx-auto flex min-h-screen max-w-[420px] flex-col bg-background">
            {/* Top bar */}
            <header className="sticky top-0 z-sticky border-b border-divider bg-surface">
                <div className="flex h-14 items-center gap-3 px-4">
                    <div className="text-h4 font-bold text-primary-500">
                        Meridian
                    </div>
                    <div className="ml-auto flex items-center gap-2">
                        <button
                            aria-label="Search"
                            className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-alt"
                        >
                            🔍
                        </button>
                        <button
                            aria-label="Messages"
                            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-surface-alt"
                        >
                            💬
                            <span className="absolute -right-1 -top-1">
                                <Badge size="sm" variant="danger" dot>
                                    2
                                </Badge>
                            </span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 space-y-3 p-3 pb-24">
                {/* Composer */}
                <Card padding="sm">
                    <div className="flex items-center gap-2">
                        <Avatar name="You" size="sm" />
                        <Input
                            size="sm"
                            placeholder="What's on your mind?"
                            className="rounded-full"
                        />
                    </div>
                </Card>

                {/* Story rail */}
                <div className="-mx-1 flex gap-2 overflow-x-auto px-1">
                    {stories.map((s) => (
                        <StoryCard
                            key={s.name}
                            authorName={s.name}
                            createStory={s.createStory}
                            seen={s.seen}
                        />
                    ))}
                </div>

                <PostCard
                    author={{ name: "Grace Hopper", subtitle: "Rear Admiral" }}
                    timestamp="2h"
                    footer={
                        <>
                            <ReactionButton icon={<LikeIcon />} label="Like" />
                            <ReactionButton
                                icon={<CommentIcon />}
                                label="Comment"
                            />
                            <ReactionButton
                                icon={<ShareIcon />}
                                label="Share"
                            />
                        </>
                    }
                >
                    One accurate measurement is worth a thousand expert
                    opinions.
                </PostCard>

                <PostCard
                    author={{ name: "Ada Lovelace" }}
                    timestamp="Yesterday"
                    media={
                        <div className="aspect-square bg-gradient-to-br from-primary-300 to-primary-700" />
                    }
                    footer={
                        <>
                            <ReactionButton icon={<LikeIcon />} label="Like" />
                            <ReactionButton
                                icon={<CommentIcon />}
                                label="Comment"
                            />
                            <ReactionButton
                                icon={<ShareIcon />}
                                label="Share"
                            />
                        </>
                    }
                >
                    The Analytical Engine has no pretensions to originate
                    anything.
                </PostCard>
            </main>

            {/* Bottom nav */}
            <nav
                aria-label="Primary"
                className="fixed inset-x-0 bottom-0 z-navbar mx-auto max-w-[420px] border-t border-divider bg-surface"
            >
                <ul className="flex h-14 items-center justify-around">
                    {bottomNav.map((n) => (
                        <li key={n.label} className="flex-1">
                            <a
                                href="#"
                                aria-current={n.active ? "page" : undefined}
                                className={`relative flex h-14 flex-col items-center justify-center text-caption ${
                                    n.active
                                        ? "text-primary-500"
                                        : "text-text-secondary"
                                }`}
                            >
                                <span aria-hidden className="text-lg">
                                    {n.icon}
                                </span>
                                {n.label}
                                {n.badge !== undefined && (
                                    <span className="absolute right-4 top-1">
                                        <Badge size="sm" variant="danger">
                                            {n.badge}
                                        </Badge>
                                    </span>
                                )}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </div>
    );
}
