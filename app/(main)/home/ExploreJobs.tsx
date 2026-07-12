"use client";

import { useMemo, useState } from "react";
import { JobCard } from "@/components/jobs/JobCard";
import { JobDetailModal } from "@/components/jobs/JobDetailModal";
import {
    computeMatchScore,
    hasMeaningfulPrefs,
    hydratePreferences,
} from "@/lib/matching";
import { usePreferencesStore } from "@/store";
import type { Job } from "@/types";

interface ExploreJobsProps {
    jobs: Job[];
    initialLimit?: number;
}

export function ExploreJobs({ jobs, initialLimit = 8 }: ExploreJobsProps) {
    const [selected, setSelected] = useState<Job | null>(null);
    const [showAll, setShowAll] = useState(false);

    const storedPrefs = usePreferencesStore((s) => s.preferences);
    const hydratedPrefs = useMemo(
        () => hydratePreferences(storedPrefs),
        [storedPrefs],
    );
    const personalized = useMemo(
        () => hasMeaningfulPrefs(storedPrefs),
        [storedPrefs],
    );

    const rankedJobs = useMemo(() => {
        if (!personalized) return jobs;
        return jobs.map((job) => ({
            ...job,
            matchScore: computeMatchScore(job, hydratedPrefs),
        }));
    }, [jobs, hydratedPrefs, personalized]);

    const visible = showAll ? rankedJobs : rankedJobs.slice(0, initialLimit);
    const hasMore = rankedJobs.length > initialLimit;

    return (
        <section id="explore-jobs">
            <div className="mb-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                    <h2 className="text-h4 font-semibold text-text-primary">
                        Explore Available Jobs
                    </h2>
                    <p className="text-caption text-text-secondary">
                        {jobs.length}{" "}
                        {jobs.length === 1 ? "opening" : "openings"} matching
                        your search
                    </p>
                </div>
            </div>

            {visible.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border bg-surface p-6 text-center">
                    <p className="text-small font-medium text-text-primary">
                        No jobs available right now.
                    </p>
                    <p className="mt-1 text-caption text-text-secondary">
                        Try adjusting your preferences to widen the search.
                    </p>
                </div>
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

            {hasMore && !showAll && (
                <div className="mt-4 flex justify-center">
                    <button
                        type="button"
                        onClick={() => setShowAll(true)}
                        className="h-9 rounded-full border border-primary-500/30 bg-primary-100 px-4 text-caption font-medium text-primary-700 transition-colors hover:bg-primary-100/70"
                    >
                        Show all {jobs.length}
                    </button>
                </div>
            )}

            <JobDetailModal
                job={selected}
                open={selected !== null}
                onClose={() => setSelected(null)}
            />
        </section>
    );
}
