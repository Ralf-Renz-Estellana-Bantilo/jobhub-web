"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { IconSearch } from "@tabler/icons-react";
import { Input } from "@/design-system/components";
import { JobCard } from "@/components/jobs/JobCard";
import { JobDetailModal } from "@/components/jobs/JobDetailModal";
import { EmptyState } from "@/components/jobs/EmptyState";
import { bookmarkKey, useJobsStore } from "@/store";
import { cn } from "@/lib/utils";
import type { Job } from "@/types";

const SORT_OPTIONS = ["Recent", "Salary", "Title"] as const;
type SortKey = (typeof SORT_OPTIONS)[number];

interface SavedJobsListProps {
    jobs: Job[];
}

export function SavedJobsList({ jobs }: SavedJobsListProps) {
    const router = useRouter();
    const bookmarkedKeys = useJobsStore((s) => s.bookmarkedKeys);
    const [activeSort, setActiveSort] = useState<SortKey>("Recent");
    const [searchQuery, setSearchQuery] = useState("");
    const [selected, setSelected] = useState<Job | null>(null);

    const visible = useMemo(() => {
        const q = searchQuery.trim().toLowerCase();
        const filtered = jobs.filter((j) => {
            if (!bookmarkedKeys.has(bookmarkKey(j))) return false;
            if (!q) return true;
            return (
                j.title.toLowerCase().includes(q) ||
                j.company.toLowerCase().includes(q)
            );
        });

        const sorted = [...filtered];
        if (activeSort === "Recent") {
            sorted.sort(
                (a, b) =>
                    new Date(b.postedDate).getTime() -
                    new Date(a.postedDate).getTime(),
            );
        } else if (activeSort === "Salary") {
            sorted.sort(
                (a, b) =>
                    (b.salaryMax ?? b.salaryMin ?? 0) -
                    (a.salaryMax ?? a.salaryMin ?? 0),
            );
        } else {
            sorted.sort((a, b) => a.title.localeCompare(b.title));
        }
        return sorted;
    }, [jobs, bookmarkedKeys, searchQuery, activeSort]);

    return (
        <>
            <Input
                size="lg"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search saved items..."
                leftAddon={<IconSearch className="h-4 w-4" />}
            />

            <div className="flex items-center justify-between">
                <div className="flex gap-1">
                    {SORT_OPTIONS.map((s) => (
                        <button
                            key={s}
                            onClick={() => setActiveSort(s)}
                            className={cn(
                                "rounded-full px-4 py-1.5 text-small font-medium transition-colors",
                                activeSort === s
                                    ? "bg-primary-500 text-text-inverse"
                                    : "text-text-secondary hover:text-text-primary",
                            )}
                        >
                            {s}
                        </button>
                    ))}
                </div>
                <span className="text-caption text-text-secondary">
                    {visible.length} saved
                </span>
            </div>

            {visible.length === 0 ? (
                <EmptyState
                    type="bookmarks"
                    onAction={() => router.push("/search")}
                />
            ) : (
                <div className="space-y-3">
                    {visible.map((job) => (
                        <JobCard
                            key={job.id}
                            job={job}
                            onSelect={setSelected}
                        />
                    ))}
                </div>
            )}

            <JobDetailModal
                job={selected}
                open={selected !== null}
                onClose={() => setSelected(null)}
            />
        </>
    );
}
