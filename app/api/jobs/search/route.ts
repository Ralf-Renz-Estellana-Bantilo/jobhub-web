import { NextRequest, NextResponse } from "next/server";
import { getAllJobs } from "@/services/aggregator";
import type {
    EmploymentType,
    ExperienceLevel,
    JobProvider,
    SearchFilters,
    WorkSetup,
} from "@/types";

export const dynamic = "force-dynamic";

const splitCsv = (v: string | null): string[] =>
    v
        ? v
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean)
        : [];

export async function GET(req: NextRequest) {
    const sp = req.nextUrl.searchParams;
    const query = sp.get("q")?.trim() ?? "";
    if (!query || query.length < 2) {
        return NextResponse.json({ data: [], total: 0 });
    }

    const salaryMin = Number(sp.get("salaryMin") ?? "");
    const salaryMax = Number(sp.get("salaryMax") ?? "");
    const filters: SearchFilters = {
        query,
        countries: splitCsv(sp.get("country")),
        workSetups: splitCsv(sp.get("workSetup")) as WorkSetup[],
        employmentTypes: splitCsv(sp.get("employmentType")) as EmploymentType[],
        experienceLevels: splitCsv(
            sp.get("experienceLevel"),
        ) as ExperienceLevel[],
        providers: splitCsv(sp.get("provider")) as JobProvider[],
        salaryMin:
            Number.isFinite(salaryMin) && salaryMin > 0 ? salaryMin : undefined,
        salaryMax:
            Number.isFinite(salaryMax) && salaryMax > 0 ? salaryMax : undefined,
        datePosted:
            (sp.get("datePosted") as SearchFilters["datePosted"] | null) ??
            undefined,
        page: Number(sp.get("page") ?? 1),
        limit: Number(sp.get("limit") ?? 10),
        sortBy:
            (sp.get("sort") as SearchFilters["sortBy"] | null) ?? "relevance",
    };

    const jobs = await getAllJobs(filters);

    const sorted = [...jobs];
    if (filters.sortBy === "date") {
        sorted.sort(
            (a, b) =>
                new Date(b.postedDate).getTime() -
                new Date(a.postedDate).getTime(),
        );
    } else if (filters.sortBy === "salary") {
        sorted.sort(
            (a, b) =>
                (b.salaryMax ?? b.salaryMin ?? 0) -
                (a.salaryMax ?? a.salaryMin ?? 0),
        );
    }

    const hasMore = sorted.length >= 5;

    return NextResponse.json({
        data: sorted,
        total: sorted.length,
        page: filters.page,
        hasMore,
    });
}
