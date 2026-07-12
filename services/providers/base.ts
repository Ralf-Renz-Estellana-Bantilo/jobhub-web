import type { Job, JobDetails, SearchFilters } from "@/types";

export interface IJobProvider {
    readonly name: string;
    searchJobs(filters: SearchFilters): Promise<Job[]>;
    normalizeJob(data: unknown): Job;
    fetchDetails(id: string): Promise<JobDetails>;
}

export abstract class BaseJobProvider implements IJobProvider {
    abstract readonly name: string;

    abstract searchJobs(filters: SearchFilters): Promise<Job[]>;
    abstract normalizeJob(data: unknown): Job;
    abstract fetchDetails(id: string): Promise<JobDetails>;

    protected buildHeaders(extra?: Record<string, string>) {
        return {
            "Content-Type": "application/json",
            "User-Agent": "JobHub/1.0",
            ...extra,
        };
    }

    protected handleError(error: unknown, context: string): never {
        const message =
            error instanceof Error ? error.message : "Unknown error";
        throw new Error(`[${this.name}] ${context}: ${message}`);
    }
}
