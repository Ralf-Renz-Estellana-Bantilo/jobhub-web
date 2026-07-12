import { BaseJobProvider } from "../base";
import type { Job, JobDetails, SearchFilters } from "@/types";
import { aggregateJobs, getJobById } from "../../aggregator";

export class JobStreetProvider extends BaseJobProvider {
    readonly name = "jobstreet";

    async searchJobs(filters: SearchFilters): Promise<Job[]> {
        const jobs = await aggregateJobs(filters);
        return jobs.filter((j) => j.provider === "jobstreet");
    }

    normalizeJob(data: unknown): Job {
        return data as Job;
    }

    async fetchDetails(id: string): Promise<JobDetails> {
        const job = await getJobById(id);
        if (!job) throw new Error(`Job ${id} not found`);
        return job;
    }
}
