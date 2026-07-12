import { NextResponse } from "next/server";
import { MOCK_JOBS, MOCK_STATS } from "@/lib/mock-data";

export const dynamic = "force-dynamic";

export async function GET() {
    const providerCounts = MOCK_JOBS.reduce(
        (acc, j) => ({ ...acc, [j.provider]: (acc[j.provider] ?? 0) + 1 }),
        {} as Record<string, number>,
    );

    const skillCounts = MOCK_JOBS.flatMap((j) => j.skills).reduce(
        (acc, s) => ({ ...acc, [s]: (acc[s] ?? 0) + 1 }),
        {} as Record<string, number>,
    );
    const topSkills = Object.entries(skillCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 10)
        .map(([skill, count]) => ({ skill, count }));

    const companyCounts = MOCK_JOBS.reduce(
        (acc, j) => ({
            ...acc,
            [j.company]: {
                count: (acc[j.company]?.count ?? 0) + 1,
                logo: j.companyLogo,
            },
        }),
        {} as Record<string, { count: number; logo?: string }>,
    );
    const topCompanies = Object.entries(companyCounts)
        .sort(([, a], [, b]) => b.count - a.count)
        .slice(0, 6)
        .map(([company, { count, logo }]) => ({ company, count, logo }));

    const setupCounts = MOCK_JOBS.reduce(
        (acc, j) => ({ ...acc, [j.workSetup]: (acc[j.workSetup] ?? 0) + 1 }),
        {} as Record<string, number>,
    );
    const jobsByWorkSetup = Object.entries(setupCounts).map(
        ([name, value]) => ({
            name,
            value,
        }),
    );

    // Mock salary trend (last 7 days)
    const salaryTrend = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        return {
            date: d.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
            }),
            avg: 140000 + Math.floor(Math.random() * 40000),
        };
    });

    return NextResponse.json({
        data: {
            ...MOCK_STATS,
            jobsByProvider: providerCounts,
            topSkills,
            topCompanies,
            salaryTrend,
            jobsByWorkSetup,
        },
    });
}
