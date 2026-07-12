import { NextRequest, NextResponse } from "next/server";
import { SearchFiltersSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";
import { getAllJobs } from "@/services/aggregator";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
    const ip = req.headers.get("x-forwarded-for") ?? "anon";
    const { success } = rateLimit(`jobs:${ip}`, 60, 60_000);
    if (!success) {
        return NextResponse.json(
            { error: "Too many requests" },
            { status: 429 },
        );
    }

    const sp = req.nextUrl.searchParams;
    const raw = {
        query: sp.get("query") ?? undefined,
        page: sp.get("page") ?? "1",
        limit: sp.get("limit") ?? "20",
        sortBy: sp.get("sortBy") ?? "relevance",
        workSetups: sp.getAll("workSetup"),
        providers: sp.getAll("provider"),
        employmentTypes: sp.getAll("employmentType"),
        experienceLevels: sp.getAll("experienceLevel"),
        countries: sp.getAll("country"),
        salaryMin: sp.get("salaryMin") ?? undefined,
        salaryMax: sp.get("salaryMax") ?? undefined,
        datePosted: sp.get("datePosted") ?? undefined,
    };

    const filters = SearchFiltersSchema.parse(raw);
    const jobs = await getAllJobs(filters);

    if (filters.sortBy === "date") {
        jobs.sort(
            (a, b) =>
                new Date(b.postedDate).getTime() -
                new Date(a.postedDate).getTime(),
        );
    } else if (filters.sortBy === "salary") {
        jobs.sort(
            (a, b) =>
                (b.salaryMax ?? b.salaryMin ?? 0) -
                (a.salaryMax ?? a.salaryMin ?? 0),
        );
    }

    const page = filters.page ?? 1;
    const limit = filters.limit ?? 20;
    const total = jobs.length;
    const start = (page - 1) * limit;
    const paginated = jobs.slice(start, start + limit);

    return NextResponse.json({
        data: paginated,
        total,
        page,
        totalPages: Math.ceil(total / limit),
        hasMore: start + limit < total,
    });
}
