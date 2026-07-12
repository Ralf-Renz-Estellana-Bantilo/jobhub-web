"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { IconSparkles, IconSettings } from "@tabler/icons-react";
import { JobCard } from "@/components/jobs/JobCard";
import { JobDetailModal } from "@/components/jobs/JobDetailModal";
import {
    computeMatchScore,
    hasMeaningfulPrefs,
    hydratePreferences,
} from "@/lib/matching";
import { CURRENCY_SYMBOL } from "@/lib/utils";
import { usePreferencesStore } from "@/store";
import type { Job, UserPreferences } from "@/types";

interface RecommendedJobsProps {
    jobs: Job[];
    limit?: number;
}

type QuickFilter = "All" | "Remote" | "Hybrid" | "Frontend" | "SalaryHigh";

const QUICK_FILTERS: QuickFilter[] = [
    "All",
    "Remote",
    "Hybrid",
    "Frontend",
    "SalaryHigh",
];

const SALARY_HIGH_THRESHOLD = 100000;

function matchesAnyPreference(job: Job, prefs: UserPreferences): boolean {
    const titles = prefs.jobTitles.map((t) => t.toLowerCase());
    const skills = prefs.skills.map((s) => s.toLowerCase());
    if (!titles.length && !skills.length) return true;

    const jobTitle = job.title.toLowerCase();
    const jobSkills = job.skills.map((s) => s.toLowerCase());

    const titleHit = titles.some((t) => {
        if (jobTitle.includes(t) || t.includes(jobTitle)) return true;
        const words = t.split(/\s+/).filter(Boolean);
        return words.some((w) => jobTitle.includes(w));
    });
    if (titleHit) return true;

    return skills.some((s) =>
        jobSkills.some((js) => js.includes(s) || s.includes(js)),
    );
}

function passesQuickFilter(
    job: Job,
    filter: QuickFilter,
    prefs: UserPreferences,
): boolean {
    switch (filter) {
        case "All":
            return matchesAnyPreference(job, prefs);
        case "Remote":
            return job.workSetup === "Remote";
        case "Hybrid":
            return job.workSetup === "Hybrid";
        case "Frontend": {
            const haystack =
                `${job.title} ${job.skills.join(" ")} ${job.tags?.join(" ") ?? ""}`.toLowerCase();
            return /front[- ]?end|react|vue|angular|next\.?js/.test(haystack);
        }
        case "SalaryHigh":
            return (
                (job.salaryMin ?? job.salaryMax ?? 0) >= SALARY_HIGH_THRESHOLD
            );
    }
}

export function RecommendedJobs({ jobs, limit = 4 }: RecommendedJobsProps) {
    const stored = usePreferencesStore((s) => s.preferences);
    const personalized = hasMeaningfulPrefs(stored);
    const [activeFilter, setActiveFilter] = useState<QuickFilter>("All");
    const [selected, setSelected] = useState<Job | null>(null);

    const prefs = useMemo(() => hydratePreferences(stored), [stored]);

    const filterLabel = (f: QuickFilter): string =>
        f === "SalaryHigh" ? `${CURRENCY_SYMBOL[prefs.currency]}100k+` : f;

    const ranked = useMemo(() => {
        const inCountry = (job: Job) =>
            Boolean(job.country) &&
            prefs.countries.includes(job.country as string);

        const normalized = jobs
            .filter(inCountry)
            .filter((job) => passesQuickFilter(job, activeFilter, prefs))
            .map((j) => ({ ...j, postedDate: new Date(j.postedDate) }));

        if (!personalized) {
            return [...normalized]
                .sort((a, b) => b.postedDate.getTime() - a.postedDate.getTime())
                .slice(0, limit);
        }

        return normalized
            .map((job) => ({
                ...job,
                matchScore: computeMatchScore(job, prefs),
            }))
            .filter((job) => (job.matchScore ?? 0) > 0)
            .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0))
            .slice(0, limit);
    }, [jobs, prefs, personalized, activeFilter, limit]);

    return (
        <section id="recommended-jobs">
            <div className="mb-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                    <h2 className="text-h4 font-semibold text-text-primary">
                        Recommended for You
                    </h2>
                    <p className="text-caption text-text-secondary">
                        {personalized ? (
                            <>
                                <IconSparkles className="mr-1 inline h-3 w-3 text-primary-500" />
                                Ranked by your preferences ·{" "}
                                {prefs.countries.join(", ")}
                            </>
                        ) : (
                            <>
                                Latest jobs in {prefs.countries.join(", ")} —
                                set preferences to personalize
                            </>
                        )}
                    </p>
                </div>
                {!personalized && (
                    <Link
                        href="/settings/preferences"
                        className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full border border-primary-500/30 bg-primary-100 px-3 text-caption font-medium text-primary-700 transition-colors hover:bg-primary-100/70"
                    >
                        <IconSettings className="h-3 w-3" />
                        Personalize
                    </Link>
                )}
            </div>

            <div
                id="quick-filters"
                role="tablist"
                aria-label="Quick job filters"
                className="scrollbar-hide -mx-4 mb-4 flex gap-2 overflow-x-auto px-4"
            >
                {QUICK_FILTERS.map((f) => {
                    const active = f === activeFilter;
                    return (
                        <button
                            key={f}
                            id={`quick-filter-${f.toLowerCase().replace(/[^a-z0-9]/g, "-")}`}
                            role="tab"
                            aria-selected={active}
                            onClick={() => setActiveFilter(f)}
                            className={
                                active
                                    ? "h-8 shrink-0 rounded-full border border-primary-500 bg-primary-500 px-4 text-small font-medium text-text-inverse"
                                    : "h-8 shrink-0 rounded-full border border-border bg-surface-alt px-4 text-small font-medium text-text-primary transition-colors hover:border-primary-500 hover:text-primary-500"
                            }
                        >
                            {filterLabel(f)}
                        </button>
                    );
                })}
            </div>

            {ranked.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border bg-surface p-6 text-center">
                    <p className="text-small font-medium text-text-primary">
                        {activeFilter === "All"
                            ? `No jobs in ${prefs.countries.join(", ")}`
                            : `No ${filterLabel(activeFilter)} jobs match your preferences`}
                    </p>
                    <p className="mt-1 text-caption text-text-secondary">
                        Try a different filter or adjust your{" "}
                        <Link
                            href="/settings/preferences"
                            className="text-primary-500 hover:underline"
                        >
                            preferences
                        </Link>
                        .
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {ranked.map((job) => (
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
        </section>
    );
}
