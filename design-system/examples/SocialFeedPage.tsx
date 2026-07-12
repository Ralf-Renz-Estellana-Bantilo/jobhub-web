"use client";

import * as React from "react";
import {
    Avatar,
    Card,
    Input,
    PostCard,
    ReactionButton,
    StoryCard,
    Button,
    Comment,
    Badge,
} from "../components";

/**
 * Example — SocialFeedPage
 *
 * Classic 3-column social layout: nav | feed | contacts.
 */

const stories = [
    { name: "Create", createStory: true },
    { name: "Ada Lovelace", seen: false },
    { name: "Grace Hopper", seen: true },
    { name: "Alan Turing", seen: false },
    { name: "Barbara Liskov", seen: true },
];

const contacts = [
    { name: "Ada Lovelace", status: "online" as const },
    { name: "Grace Hopper", status: "online" as const },
    { name: "Alan Turing", status: "away" as const },
    { name: "Barbara Liskov", status: "offline" as const },
    { name: "Katherine Johnson", status: "online" as const },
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

export default function SocialFeedPage() {
    const [liked, setLiked] = React.useState(false);

    return (
        <div className="min-h-screen bg-background">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-4 md:grid-cols-[280px_1fr] lg:grid-cols-[280px_1fr_320px]">
                {/* Left rail */}
                <aside className="hidden md:block">
                    <Card padding="sm" elevation="flat">
                        <nav className="space-y-1">
                            {[
                                "Home",
                                "Friends",
                                "Groups",
                                "Marketplace",
                                "Watch",
                                "Events",
                            ].map((label) => (
                                <a
                                    key={label}
                                    href="#"
                                    className="flex h-10 items-center gap-3 rounded-md px-3 text-small font-medium hover:bg-surface-hover"
                                >
                                    <span className="h-6 w-6 rounded-full bg-primary-100" />
                                    {label}
                                </a>
                            ))}
                        </nav>
                    </Card>
                </aside>

                {/* Feed */}
                <main className="mx-auto w-full max-w-2xl space-y-4">
                    {/* Story rail */}
                    <div className="flex gap-2 overflow-x-auto pb-2">
                        {stories.map((s) => (
                            <StoryCard
                                key={s.name}
                                authorName={s.name}
                                createStory={s.createStory}
                                seen={s.seen}
                            />
                        ))}
                    </div>

                    {/* Composer */}
                    <Card>
                        <div className="flex items-center gap-3">
                            <Avatar name="You" size="md" />
                            <Input
                                placeholder="What's on your mind?"
                                className="rounded-full"
                                size="lg"
                            />
                        </div>
                        <div className="mt-3 flex gap-2 border-t border-divider pt-3">
                            <Button variant="ghost" size="sm">
                                Live
                            </Button>
                            <Button variant="ghost" size="sm">
                                Photo/Video
                            </Button>
                            <Button variant="ghost" size="sm">
                                Feeling
                            </Button>
                        </div>
                    </Card>

                    {/* Post */}
                    <PostCard
                        author={{
                            name: "Grace Hopper",
                            subtitle: "Rear Admiral",
                        }}
                        timestamp="2h"
                        reactions={
                            <div className="flex items-center justify-between">
                                <span>👍 ❤️ 128</span>
                                <span>24 comments · 3 shares</span>
                            </div>
                        }
                        footer={
                            <>
                                <ReactionButton
                                    icon={<LikeIcon />}
                                    label="Like"
                                    active={liked}
                                    onClick={() => setLiked((v) => !v)}
                                />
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
                        The most damaging phrase in the language is:
                        &ldquo;It&apos;s always been done that way.&rdquo;
                    </PostCard>

                    <PostCard
                        author={{
                            name: "Alan Turing",
                            subtitle: "Computer scientist",
                        }}
                        timestamp="Yesterday at 18:04"
                        media={
                            <div className="aspect-video bg-gradient-to-br from-primary-300 to-primary-700" />
                        }
                        footer={
                            <>
                                <ReactionButton
                                    icon={<LikeIcon />}
                                    label="Like"
                                />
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
                        Sometimes it is the people no one imagines anything of
                        who do the things that no one can imagine.
                    </PostCard>

                    {/* Comments demo */}
                    <Card>
                        <div className="space-y-3">
                            <Comment
                                authorName="Ada Lovelace"
                                timestamp="1h"
                                likes={4}
                                onLike={() => {}}
                                onReply={() => {}}
                            >
                                Beautifully put.
                            </Comment>
                            <Comment
                                authorName="Katherine Johnson"
                                timestamp="45m"
                                likes={2}
                                onLike={() => {}}
                                onReply={() => {}}
                            >
                                Sharing this with the whole team.
                            </Comment>
                        </div>
                    </Card>
                </main>

                {/* Right rail */}
                <aside className="hidden lg:block">
                    <Card padding="sm" elevation="flat">
                        <div className="px-2 py-1 text-caption font-semibold uppercase tracking-wide text-text-secondary">
                            Contacts
                        </div>
                        <div className="space-y-1">
                            {contacts.map((c) => (
                                <a
                                    key={c.name}
                                    href="#"
                                    className="flex h-10 items-center gap-3 rounded-md px-2 hover:bg-surface-hover"
                                >
                                    <Avatar
                                        name={c.name}
                                        size="sm"
                                        status={c.status}
                                    />
                                    <span className="text-small font-medium">
                                        {c.name}
                                    </span>
                                    {c.status === "online" && (
                                        <Badge
                                            size="sm"
                                            variant="success"
                                            className="ml-auto"
                                        >
                                            new
                                        </Badge>
                                    )}
                                </a>
                            ))}
                        </div>
                    </Card>
                </aside>
            </div>
        </div>
    );
}
