"use client";

import { motion } from "framer-motion";
import { IconSearchOff, IconBookmark, IconBell } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
    type?: "search" | "bookmarks" | "alerts" | "hidden";
    onAction?: () => void;
}

const STATES = {
    search: {
        icon: IconSearchOff,
        title: "No jobs found",
        description:
            "Try adjusting your filters or search with different keywords.",
        action: "Clear filters",
    },
    bookmarks: {
        icon: IconBookmark,
        title: "No saved jobs yet",
        description: "Bookmark jobs you're interested in to find them here.",
        action: "Browse jobs",
    },
    alerts: {
        icon: IconBell,
        title: "No alerts yet",
        description: "You'll see job alerts and notifications here.",
        action: "Set preferences",
    },
    hidden: {
        icon: IconSearchOff,
        title: "No hidden jobs",
        description: "Jobs you hide will appear here.",
        action: "Browse jobs",
    },
};

export function EmptyState({ type = "search", onAction }: EmptyStateProps) {
    const state = STATES[type];
    const Icon = state.icon;

    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center gap-4 py-20 text-center"
        >
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-surface-alt">
                <Icon className="h-9 w-9 text-icon" />
            </div>
            <div>
                <h3 className="text-h4 font-semibold text-text-primary">
                    {state.title}
                </h3>
                <p className="mt-1 max-w-sm text-small text-text-secondary">
                    {state.description}
                </p>
            </div>
            {onAction && (
                <Button variant="outline" onClick={onAction}>
                    {state.action}
                </Button>
            )}
        </motion.div>
    );
}
