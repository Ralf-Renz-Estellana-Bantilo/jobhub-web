import type { Job, JobDetails, SearchFilters } from "@/types";
import {
    fetchJSearchJobs,
    fetchJSearchJobById,
    isJSearchConfigured,
} from "@/lib/jsearch";
import { MOCK_JOBS } from "@/lib/mock-data";

function applyClientFilters(jobs: Job[], filters: SearchFilters): Job[] {
    let out = jobs;

    if (filters.workSetups?.length) {
        out = out.filter((j) => filters.workSetups!.includes(j.workSetup));
    }
    if (filters.providers?.length) {
        out = out.filter((j) => filters.providers!.includes(j.provider));
    }
    if (filters.employmentTypes?.length) {
        out = out.filter((j) =>
            filters.employmentTypes!.includes(j.employmentType),
        );
    }
    if (filters.experienceLevels?.length) {
        out = out.filter(
            (j) =>
                j.experienceLevel &&
                filters.experienceLevels!.includes(j.experienceLevel),
        );
    }
    if (filters.countries?.length) {
        const wanted = filters.countries.map((c) => c.toLowerCase());
        out = out.filter(
            (j) => j.country && wanted.includes(j.country.toLowerCase()),
        );
    }
    if (filters.salaryMin) {
        out = out.filter((j) => (j.salaryMax ?? 0) >= filters.salaryMin!);
    }
    if (filters.salaryMax) {
        out = out.filter(
            (j) => (j.salaryMin ?? Infinity) <= filters.salaryMax!,
        );
    }
    if (filters.query) {
        const terms = (
            Array.isArray(filters.query) ? filters.query : [filters.query]
        )
            .map((q) => q.trim().toLowerCase())
            .filter(Boolean);
        if (terms.length) {
            out = out.filter((j) => {
                const title = j.title.toLowerCase();
                const company = j.company.toLowerCase();
                const skills = j.skills.map((s) => s.toLowerCase());
                return terms.some(
                    (q) =>
                        title.includes(q) ||
                        company.includes(q) ||
                        skills.some((s) => s.includes(q)),
                );
            });
        }
    }
    return out;
}

export async function fetchJobs(filters: SearchFilters): Promise<Job[]> {
    if (!isJSearchConfigured()) {
        return MOCK_JOBS;
    }
    try {
        return await fetchJSearchJobs(filters);
    } catch (err) {
        console.error(
            "[aggregator] JSearch fetch failed, falling back to mock:",
            err,
        );
        return MOCK_JOBS;
    }
}

export async function aggregateJobs(filters: SearchFilters): Promise<Job[]> {
    const jobs = await fetchJobs(filters);
    const filtered = applyClientFilters(jobs, filters);

    const seen = new Set<string>();
    const result = filtered.filter((job) => {
        const key = `${job.provider}:${job.externalId}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });

    return result;
}

export async function getAllJobs(filters: SearchFilters): Promise<Job[]> {
    return aggregateJobs(filters);
}

export async function getJobById(id: string): Promise<JobDetails | null> {
    if (!isJSearchConfigured()) {
        const mock = MOCK_JOBS.find((j) => j.id === id || j.externalId === id);
        if (!mock) return null;
        return {
            ...mock,
            responsibilities: [],
            requirements: [],
            benefits: [],
        };
    }
    try {
        return await fetchJSearchJobById(id);
    } catch (err) {
        console.error("[aggregator] JSearch details failed:", err);
        return null;
    }
}
