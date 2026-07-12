"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useSearchParams } from "next/navigation";
import {
    IconAdjustmentsHorizontal,
    IconArrowsSort,
    IconHistory,
    IconX,
} from "@tabler/icons-react";
import { Button } from "@/design-system/components";
import { SearchBar } from "@/components/search/SearchBar";
import { FilterChips } from "@/components/filters/FilterChips";
import { SearchFilterSheet } from "@/components/filters/SearchFilterSheet";
import { JobCard } from "@/components/jobs/JobCard";
import { JobDetailModal } from "@/components/jobs/JobDetailModal";
import { JobListSkeleton } from "@/components/jobs/JobCardSkeleton";
import { EmptyState } from "@/components/jobs/EmptyState";
import { TopNav } from "@/components/layout/Navbar";
import { usePreferencesStore, useSearchStore } from "@/store";
import {
    computeMatchScore,
    hasMeaningfulPrefs,
    hydratePreferences,
} from "@/lib/matching";
import type { Job, SearchFilters } from "@/types";
import RecentSearches from "./components/RecentSearches";

const SORT_OPTIONS: {
    value: NonNullable<SearchFilters["sortBy"]>;
    label: string;
}[] = [
    { value: "relevance", label: "Relevance" },
    { value: "date", label: "Newest" },
    { value: "salary", label: "Salary" },
];

const PAGE_SIZE = 10;

function buildSearchUrl(
    query: string,
    filters: SearchFilters,
    page: number,
): string {
    const url = new URL("/api/jobs/search", window.location.origin);
    url.searchParams.set("q", query);
    url.searchParams.set("page", String(page));
    url.searchParams.set("limit", String(PAGE_SIZE));
    if (filters.workSetups?.length)
        url.searchParams.set("workSetup", filters.workSetups.join(","));
    if (filters.employmentTypes?.length)
        url.searchParams.set(
            "employmentType",
            filters.employmentTypes.join(","),
        );
    if (filters.experienceLevels?.length)
        url.searchParams.set(
            "experienceLevel",
            filters.experienceLevels.join(","),
        );
    if (filters.providers?.length)
        url.searchParams.set("provider", filters.providers.join(","));
    if (filters.countries?.length)
        url.searchParams.set("country", filters.countries.join(","));
    if (filters.salaryMin)
        url.searchParams.set("salaryMin", String(filters.salaryMin));
    if (filters.salaryMax)
        url.searchParams.set("salaryMax", String(filters.salaryMax));
    if (filters.datePosted)
        url.searchParams.set("datePosted", filters.datePosted);
    if (filters.sortBy) url.searchParams.set("sort", filters.sortBy);
    return url.toString();
}

export default function SearchPage() {
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get("q") ?? "";
    const {
        filters,
        setFilters,
        recentSearches,
        addRecentSearch,
        clearRecentSearches,
    } = useSearchStore();
    const storedPrefs = usePreferencesStore((s) => s.preferences);
    const setStoredPrefs = usePreferencesStore((s) => s.setPreferences);

    const [query, setQuery] = useState(initialQuery);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(false);
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selected, setSelected] = useState<Job | null>(null);
    const [sortMenuOpen, setSortMenuOpen] = useState(false);
    const [filterOpen, setFilterOpen] = useState(false);
    const prefsHydrated = useRef(false);
    const sentinelRef = useRef<HTMLDivElement>(null);
    const seenIds = useRef<Set<string>>(new Set());

    useEffect(() => {
        if (prefsHydrated.current) return;
        prefsHydrated.current = true;

        const controller = new AbortController();
        (async () => {
            try {
                const res = await fetch("/api/preferences", {
                    signal: controller.signal,
                });
                if (!res.ok) return;
                const { data } = await res.json();
                if (!data) return;

                setStoredPrefs(data);

                const patch: Partial<SearchFilters> = {};
                if (!filters.countries?.length && data.countries?.length)
                    patch.countries = data.countries;
                if (!filters.workSetups?.length && data.workSetups?.length)
                    patch.workSetups = data.workSetups;
                if (
                    !filters.employmentTypes?.length &&
                    data.employmentTypes?.length
                )
                    patch.employmentTypes = data.employmentTypes;
                if (
                    !filters.experienceLevels?.length &&
                    data.experienceLevels?.length
                )
                    patch.experienceLevels = data.experienceLevels;
                if (!filters.salaryMin && data.salaryMin)
                    patch.salaryMin = data.salaryMin;
                if (!filters.salaryMax && data.salaryMax)
                    patch.salaryMax = data.salaryMax;

                if (Object.keys(patch).length > 0) setFilters(patch);
            } catch {}
        })();
        return () => controller.abort();
    }, []);

    const activeSort = filters.sortBy ?? "relevance";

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

    const activeFilterCount =
        (filters.countries?.length ?? 0) +
        (filters.workSetups?.length ?? 0) +
        (filters.employmentTypes?.length ?? 0) +
        (filters.experienceLevels?.length ?? 0) +
        (filters.providers?.length ?? 0) +
        (filters.datePosted ? 1 : 0) +
        (filters.salaryMin || filters.salaryMax ? 1 : 0);

    const filterKey = useMemo(
        () =>
            JSON.stringify({
                w: filters.workSetups ?? [],
                e: filters.employmentTypes ?? [],
                x: filters.experienceLevels ?? [],
                p: filters.providers ?? [],
                c: filters.countries ?? [],
                smin: filters.salaryMin ?? 0,
                smax: filters.salaryMax ?? 0,
                d: filters.datePosted ?? "",
                s: filters.sortBy ?? "relevance",
            }),
        [filters],
    );

    const fetchPage = useCallback(
        async (q: string, pageNum: number, signal: AbortSignal) => {
            const res = await fetch(buildSearchUrl(q, filters, pageNum), {
                signal,
            });
            if (!res.ok) throw new Error(`Search failed (${res.status})`);
            return (await res.json()) as {
                data: Job[];
                hasMore: boolean;
                total: number;
            };
        },
        [filters],
    );

    useEffect(() => {
        const controller = new AbortController();
        const timer = setTimeout(async () => {
            if (!query || query.length < 2) {
                setJobs([]);
                setHasMore(false);
                setLoading(false);
                seenIds.current = new Set();
                return;
            }
            setLoading(true);
            setError(null);
            setPage(1);
            seenIds.current = new Set();
            try {
                const body = await fetchPage(query, 1, controller.signal);
                const fresh = body.data.filter((j) => {
                    if (seenIds.current.has(j.id)) return false;
                    seenIds.current.add(j.id);
                    return true;
                });
                setJobs(fresh);
                setHasMore(body.hasMore);
            } catch (err) {
                if ((err as Error).name === "AbortError") return;
                setError(err instanceof Error ? err.message : "Search failed");
                setJobs([]);
                setHasMore(false);
            } finally {
                setLoading(false);
            }
        }, 300);
        return () => {
            controller.abort();
            clearTimeout(timer);
        };
    }, [query, filterKey, fetchPage]);

    const loadMore = useCallback(async () => {
        if (loading || loadingMore || !hasMore || !query || query.length < 2)
            return;
        const controller = new AbortController();
        setLoadingMore(true);
        try {
            const nextPage = page + 1;
            const body = await fetchPage(query, nextPage, controller.signal);
            const fresh = body.data.filter((j) => {
                if (seenIds.current.has(j.id)) return false;
                seenIds.current.add(j.id);
                return true;
            });
            setJobs((prev) => [...prev, ...fresh]);
            setPage(nextPage);
            setHasMore(body.hasMore && fresh.length > 0);
        } catch (err) {
            if ((err as Error).name !== "AbortError") {
                setError(
                    err instanceof Error ? err.message : "Load more failed",
                );
            }
        } finally {
            setLoadingMore(false);
        }
    }, [fetchPage, hasMore, loading, loadingMore, page, query]);

    useEffect(() => {
        const el = sentinelRef.current;
        if (!el || !hasMore) return;
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0]?.isIntersecting) loadMore();
            },
            { rootMargin: "300px 0px" },
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [hasMore, loadMore]);

    const handleQuery = (q: string) => {
        setQuery(q);
        if (q.trim().length >= 2) addRecentSearch(q.trim());
    };

    const handleSort = (value: NonNullable<SearchFilters["sortBy"]>) => {
        setFilters({ sortBy: value });
        setSortMenuOpen(false);
    };

    return (
        <>
            <TopNav title="Search" />
            <div className="mx-auto max-w-2xl space-y-5 px-4 py-6">
                <div className="flex gap-2">
                    <SearchBar
                        className="flex-1"
                        autoFocus
                        value={query}
                        onSearch={handleQuery}
                    />
                    <Button
                        variant="outline"
                        size="icon-lg"
                        className="relative shrink-0"
                        aria-label="Filters"
                        onClick={() => setFilterOpen(true)}
                    >
                        <IconAdjustmentsHorizontal className="h-4 w-4" />
                        {activeFilterCount > 0 && (
                            <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-500 px-1 text-[10px] font-bold text-text-inverse">
                                {activeFilterCount}
                            </span>
                        )}
                    </Button>
                </div>

                {!query && (
                    <>
                        {!!recentSearches.length && (
                            <RecentSearches
                                recentSearches={recentSearches}
                                handleQuery={handleQuery}
                                clearRecentSearches={clearRecentSearches}
                            />
                        )}
                    </>
                )}

                {query && (
                    <>
                        {!loading && !error && (
                            <div className="flex items-center justify-between">
                                <p className="text-small font-semibold text-text-primary">
                                    {jobs.length}{" "}
                                    {jobs.length === 1 ? "match" : "matches"}{" "}
                                    found
                                </p>
                                <div className="relative">
                                    <button
                                        onClick={() =>
                                            setSortMenuOpen((v) => !v)
                                        }
                                        className="flex items-center gap-1 text-caption text-text-secondary hover:text-text-primary"
                                    >
                                        <IconArrowsSort className="h-3 w-3" />
                                        Sort:{" "}
                                        {
                                            SORT_OPTIONS.find(
                                                (o) => o.value === activeSort,
                                            )?.label
                                        }
                                    </button>
                                    {sortMenuOpen && (
                                        <div
                                            className="z-dropdown absolute right-0 top-full z-50 mt-1 w-40 rounded-md border border-divider bg-surface shadow-md"
                                            role="menu"
                                        >
                                            {SORT_OPTIONS.map((o) => (
                                                <button
                                                    key={o.value}
                                                    onClick={() =>
                                                        handleSort(o.value)
                                                    }
                                                    className={
                                                        "flex w-full items-center justify-between px-3 py-2 text-caption hover:bg-surface-hover " +
                                                        (o.value === activeSort
                                                            ? "font-semibold text-primary-700"
                                                            : "text-text-primary")
                                                    }
                                                >
                                                    {o.label}
                                                    {o.value === activeSort && (
                                                        <span className="text-primary-500">
                                                            •
                                                        </span>
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        <FilterChips />

                        {error && (
                            <div className="flex items-center justify-between rounded-md border border-danger/30 bg-danger-bg px-3 py-2 text-small text-danger">
                                <span>{error}</span>
                                <button
                                    onClick={() => setError(null)}
                                    aria-label="Dismiss"
                                    className="text-danger"
                                >
                                    <IconX className="h-4 w-4" />
                                </button>
                            </div>
                        )}

                        {loading ? (
                            <JobListSkeleton count={4} />
                        ) : jobs.length === 0 && !error ? (
                            <EmptyState
                                type="search"
                                onAction={() => setQuery("")}
                            />
                        ) : (
                            <>
                                <div className="space-y-3">
                                    {rankedJobs.map((job) => (
                                        <JobCard
                                            key={job.id}
                                            job={job}
                                            onSelect={setSelected}
                                        />
                                    ))}
                                </div>

                                {hasMore ? (
                                    <div ref={sentinelRef} className="py-6">
                                        {loadingMore ? (
                                            <JobListSkeleton count={2} />
                                        ) : (
                                            <div className="text-center text-caption text-text-secondary">
                                                Loading more jobs...
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    jobs.length >= PAGE_SIZE && (
                                        <p className="py-6 text-center text-caption text-text-secondary">
                                            You&apos;ve reached the end.
                                        </p>
                                    )
                                )}
                            </>
                        )}
                    </>
                )}
            </div>

            <JobDetailModal
                job={selected}
                open={selected !== null}
                onClose={() => setSelected(null)}
            />

            <SearchFilterSheet
                open={filterOpen}
                onClose={() => setFilterOpen(false)}
                filters={filters}
                onApply={(patch) => setFilters(patch)}
            />
        </>
    );
}
