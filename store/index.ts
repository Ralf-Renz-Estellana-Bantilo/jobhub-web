import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Job, SearchFilters, UserPreferences } from "@/types";

// ─────────────────────────────────────────────
// Jobs Store
// ─────────────────────────────────────────────
export const bookmarkKey = (
    job: Pick<Job, "provider" | "externalId">,
): string => `${job.provider}:${job.externalId}`;

interface JobsState {
    bookmarkedKeys: Set<string>;
    hiddenIds: Set<string>;
    hydrated: boolean;
    toggleBookmark: (job: Job) => Promise<void>;
    hydrateBookmarks: (keys: string[]) => void;
    hideJob: (jobId: string) => void;
    restoreJob: (jobId: string) => void;
    isBookmarked: (job: Pick<Job, "provider" | "externalId">) => boolean;
    isHidden: (jobId: string) => boolean;
}

export const useJobsStore = create<JobsState>()(
    persist(
        (set, get) => ({
            bookmarkedKeys: new Set<string>(),
            hiddenIds: new Set<string>(),
            hydrated: false,

            toggleBookmark: async (job) => {
                const key = bookmarkKey(job);
                const wasBookmarked = get().bookmarkedKeys.has(key);

                set((state) => {
                    const next = new Set(state.bookmarkedKeys);
                    if (wasBookmarked) next.delete(key);
                    else next.add(key);
                    return { bookmarkedKeys: next };
                });

                try {
                    if (wasBookmarked) {
                        const params = new URLSearchParams({
                            externalId: job.externalId,
                            provider: job.provider,
                        });
                        const res = await fetch(`/api/bookmarks?${params}`, {
                            method: "DELETE",
                        });
                        if (!res.ok)
                            throw new Error("Failed to remove bookmark");
                    } else {
                        const res = await fetch("/api/bookmarks", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ job }),
                        });
                        if (!res.ok) throw new Error("Failed to save bookmark");
                    }
                } catch (err) {
                    console.error("[bookmark]", err);
                    set((state) => {
                        const next = new Set(state.bookmarkedKeys);
                        if (wasBookmarked) next.add(key);
                        else next.delete(key);
                        return { bookmarkedKeys: next };
                    });
                }
            },

            hydrateBookmarks: (keys) =>
                set({ bookmarkedKeys: new Set(keys), hydrated: true }),

            hideJob: (jobId) =>
                set((state) => ({
                    hiddenIds: new Set([...state.hiddenIds, jobId]),
                })),

            restoreJob: (jobId) =>
                set((state) => {
                    const next = new Set(state.hiddenIds);
                    next.delete(jobId);
                    return { hiddenIds: next };
                }),

            isBookmarked: (job) => get().bookmarkedKeys.has(bookmarkKey(job)),
            isHidden: (jobId) => get().hiddenIds.has(jobId),
        }),
        {
            name: "jobhub-jobs",
            partialize: (state) => ({
                bookmarkedKeys: [...state.bookmarkedKeys],
                hiddenIds: [...state.hiddenIds],
            }),
            merge: (persisted, current) => ({
                ...current,
                bookmarkedKeys: new Set(
                    (persisted as { bookmarkedKeys?: string[] })
                        .bookmarkedKeys ?? [],
                ),
                hiddenIds: new Set(
                    (persisted as { hiddenIds?: string[] }).hiddenIds ?? [],
                ),
            }),
        },
    ),
);

// ─────────────────────────────────────────────
// Search Store
// ─────────────────────────────────────────────
interface SearchState {
    filters: SearchFilters;
    recentSearches: string[];
    setFilters: (filters: Partial<SearchFilters>) => void;
    resetFilters: () => void;
    addRecentSearch: (query: string) => void;
    clearRecentSearches: () => void;
}

const DEFAULT_FILTERS: SearchFilters = {
    query: "",
    page: 1,
    limit: 10,
    sortBy: "relevance",
    countries: ["PH"],
};

export const useSearchStore = create<SearchState>()(
    persist(
        (set) => ({
            filters: DEFAULT_FILTERS,
            recentSearches: [],

            setFilters: (newFilters) =>
                set((state) => ({
                    filters: { ...state.filters, ...newFilters, page: 1 },
                })),

            resetFilters: () => set({ filters: DEFAULT_FILTERS }),

            addRecentSearch: (query) =>
                set((state) => ({
                    recentSearches: [
                        query,
                        ...state.recentSearches.filter((s) => s !== query),
                    ].slice(0, 10),
                })),

            clearRecentSearches: () => set({ recentSearches: [] }),
        }),
        { name: "jobhub-search" },
    ),
);

// ─────────────────────────────────────────────
// Preferences Store (optimistic local cache)
// ─────────────────────────────────────────────
interface PreferencesState {
    preferences: Partial<UserPreferences>;
    setPreferences: (prefs: Partial<UserPreferences>) => void;
    updatePreference: <K extends keyof UserPreferences>(
        key: K,
        value: UserPreferences[K],
    ) => void;
}

export const usePreferencesStore = create<PreferencesState>()(
    persist(
        (set) => ({
            preferences: {},
            setPreferences: (prefs) => set({ preferences: prefs }),
            updatePreference: (key, value) =>
                set((state) => ({
                    preferences: { ...state.preferences, [key]: value },
                })),
        }),
        { name: "jobhub-preferences" },
    ),
);

// ─────────────────────────────────────────────
// UI Store (theme, sidebar, modals)
// ─────────────────────────────────────────────
interface UIState {
    sidebarOpen: boolean;
    navBarVisible: boolean;
    filterDrawerOpen: boolean;
    toggleSidebar: () => void;
    setFilterDrawer: (open: boolean) => void;
    setNavBarVisible: (visible: boolean) => void;
}

export const useUIStore = create<UIState>()((set) => ({
    sidebarOpen: true,
    navBarVisible: true,
    filterDrawerOpen: false,
    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    setFilterDrawer: (open) => set({ filterDrawerOpen: open }),
    setNavBarVisible: (visible) => set({ navBarVisible: visible }),
}));
