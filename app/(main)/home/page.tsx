import type { Metadata } from "next";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { HomeStatsGrid } from "./HomeStatsGrid";
import { RecommendedJobs } from "./RecommendedJobs";
import { ExploreJobs } from "./ExploreJobs";
import { TopNav } from "@/components/layout/Navbar";
import { MOCK_STATS } from "@/lib/mock-data";
import { fetchJobs, getAllJobs } from "@/services/aggregator";

export const metadata: Metadata = {
    title: "Home",
    description: "Your personalized job dashboard",
};

export default async function HomePage() {
    const session = await auth();
    const name = session?.user?.name?.split(" ")[0] ?? "there";

    const hour = new Date().getHours();
    const greeting =
        hour < 12
            ? "Good Morning"
            : hour < 17
              ? "Good Afternoon"
              : "Good Evening";

    const prefs = session?.user?.id
        ? await prisma.userPreferences.findUnique({
              where: { userId: session.user.id },
          })
        : null;

    const toStringArray = (v: unknown): string[] =>
        Array.isArray(v)
            ? v.filter((x): x is string => typeof x === "string")
            : [];

    const prefTitles = toStringArray(prefs?.jobTitles);
    const prefCountries = toStringArray(prefs?.countries);
    const titles = prefTitles.length ? prefTitles : ["developer"];
    const countries = prefCountries.length ? prefCountries : ["PH"];

    const allJobs = await getAllJobs({
        countries,
        query: titles,
        limit: 100,
    });

    const exploreJobs = await fetchJobs({
        countries,
        query: titles,
        limit: 100,
    });

    return (
        <>
            <TopNav />
            <div className="mx-auto max-w-2xl space-y-8 px-4 py-6">
                <header>
                    <h1 className="text-h2 font-bold tracking-tight text-text-primary">
                        {greeting}, {name}
                    </h1>
                    <p className="mt-1 text-small text-text-secondary">
                        Here is what&apos;s happening with your job search
                        today.
                    </p>
                </header>

                <HomeStatsGrid
                    jobsToday={MOCK_STATS.jobsToday}
                    remoteJobs={MOCK_STATS.remoteJobs}
                    newMatches={MOCK_STATS.newMatches}
                />

                <RecommendedJobs jobs={allJobs} limit={4} />

                <ExploreJobs jobs={exploreJobs} initialLimit={8} />
            </div>
        </>
    );
}
