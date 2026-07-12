"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { bookmarkKey, useJobsStore } from "@/store";
import type { Job } from "@/types";

export function BookmarksHydrator() {
    const { status } = useSession();
    const hydrateBookmarks = useJobsStore((s) => s.hydrateBookmarks);

    useEffect(() => {
        if (status !== "authenticated") return;
        const controller = new AbortController();

        (async () => {
            try {
                const res = await fetch("/api/bookmarks", {
                    signal: controller.signal,
                    cache: "no-store",
                });
                if (!res.ok) return;
                const { data } = (await res.json()) as {
                    data: Array<{ job: Job }>;
                };
                hydrateBookmarks(data.map((b) => bookmarkKey(b.job)));
            } catch (err) {
                if ((err as Error).name !== "AbortError") {
                    console.error("[bookmarks:hydrate]", err);
                }
            }
        })();

        return () => controller.abort();
    }, [status, hydrateBookmarks]);

    return null;
}
