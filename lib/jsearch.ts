import type {
    Job,
    JobDetails,
    JobProvider,
    SearchFilters,
    EmploymentType,
    WorkSetup,
    Currency,
} from "@/types";

const JSEARCH_HOST = "jsearch.p.rapidapi.com";
const CACHE_TTL_MS = 60 * 60 * 1000;

interface JSearchJob {
    job_id: string;
    job_title: string;
    employer_name: string;
    employer_logo: string | null;
    job_publisher: string;
    job_employment_type: string | null;
    job_apply_link: string;
    job_description: string;
    job_is_remote: boolean;
    job_posted_at_datetime_utc: string | null;
    job_offer_expiration_datetime_utc: string | null;
    job_city: string | null;
    job_country: string | null;
    job_min_salary: number | null;
    job_max_salary: number | null;
    job_salary_currency: string | null;
    job_salary_period: string | null;
    job_highlights: {
        Qualifications?: string[];
        Responsibilities?: string[];
        Benefits?: string[];
    } | null;
    job_required_skills: string[] | null;
    job_required_experience: {
        required_experience_in_months: number | null;
        required_experience_level: string | null;
    } | null;
}

interface JSearchResponse {
    status: string;
    data: JSearchJob[] | { jobs?: JSearchJob[] } | null;
}

function extractJobsArray(data: JSearchResponse["data"]): JSearchJob[] {
    if (Array.isArray(data)) return data;
    if (data && typeof data === "object" && Array.isArray(data.jobs))
        return data.jobs;
    return [];
}

const cache = new Map<string, { at: number; jobs: Job[] }>();

const PUBLISHER_MAP: Record<string, JobProvider> = {
    linkedin: "linkedin",
    "linkedin.com": "linkedin",
    indeed: "indeed",
    "indeed.com": "indeed",
    jobstreet: "jobstreet",
    "jobstreet.com": "jobstreet",
    "jobstreet.com.ph": "jobstreet",
    glassdoor: "glassdoor",
    wellfound: "wellfound",
    remoteok: "remoteok",
    "we work remotely": "weworkremotely",
    kalibrr: "kalibrr",
    foundit: "foundit",
    "jobrapido.com": "jobrapido",
    bebee: "bebee",
    jobgether: "jobgether",
    "Trabajo.org": "trabajo",
};

function mapPublisher(
    publisher: string | null | undefined,
): JobProvider | null {
    if (!publisher) return null;
    const key = publisher.trim().toLowerCase();
    if (PUBLISHER_MAP[key]) return PUBLISHER_MAP[key];
    for (const [needle, provider] of Object.entries(PUBLISHER_MAP)) {
        if (key.includes(needle)) return provider;
    }
    return null;
}

function mapEmploymentType(t: string | null): EmploymentType {
    switch (t?.toUpperCase()) {
        case "FULLTIME":
            return "Full-Time";
        case "PARTTIME":
            return "Part-Time";
        case "CONTRACTOR":
            return "Contract";
        case "INTERN":
            return "Internship";
        default:
            return "Full-Time";
    }
}

function mapWorkSetup(isRemote: boolean): WorkSetup {
    return isRemote ? "Remote" : "Onsite";
}

function normalizeSalaryToYearly(
    amount: number | null,
    period: string | null,
): number | undefined {
    if (amount == null) return undefined;
    switch (period?.toUpperCase()) {
        case "HOUR":
            return Math.round(amount * 2080);
        case "MONTH":
            return Math.round(amount * 12);
        case "WEEK":
            return Math.round(amount * 52);
        case "DAY":
            return Math.round(amount * 260);
        case "YEAR":
        default:
            return Math.round(amount);
    }
}

function toCurrency(c: string | null): Currency | undefined {
    if (!c) return undefined;
    const allowed: Currency[] = ["USD", "EUR", "GBP", "AUD", "SGD", "PHP"];
    const upper = c.toUpperCase() as Currency;
    return allowed.includes(upper) ? upper : undefined;
}

export function normalizeJSearchJob(raw: JSearchJob): Job | null {
    const provider = mapPublisher(raw.job_publisher);
    if (!provider) return null;
    const location =
        [raw.job_city, raw.job_country].filter(Boolean).join(", ") ||
        (raw.job_is_remote ? "Remote" : "Unknown");

    return {
        id: raw.job_id,
        externalId: raw.job_id,
        provider,
        title: raw.job_title,
        company: raw.employer_name,
        companyLogo: raw.employer_logo ?? undefined,
        location,
        country: raw.job_country ?? undefined,
        city: raw.job_city ?? undefined,
        salaryMin: normalizeSalaryToYearly(
            raw.job_min_salary,
            raw.job_salary_period,
        ),
        salaryMax: normalizeSalaryToYearly(
            raw.job_max_salary,
            raw.job_salary_period,
        ),
        currency: toCurrency(raw.job_salary_currency),
        workSetup: mapWorkSetup(raw.job_is_remote),
        employmentType: mapEmploymentType(raw.job_employment_type),
        description: raw.job_description ?? "",
        skills: raw.job_required_skills ?? [],
        tags: [],
        url: raw.job_apply_link,
        postedDate: raw.job_posted_at_datetime_utc
            ? new Date(raw.job_posted_at_datetime_utc)
            : new Date(),
        expiresAt: raw.job_offer_expiration_datetime_utc
            ? new Date(raw.job_offer_expiration_datetime_utc)
            : undefined,
        isActive: true,
    };
}

function buildQuery(filters: SearchFilters): string {
    const parts: string[] = [];
    if (filters.query) {
        if (Array.isArray(filters.query)) {
            const terms = filters.query.map((q) => q.trim()).filter(Boolean);
            if (terms.length > 1)
                parts.push(terms.map((t) => `"${t}"`).join(" OR "));
            else if (terms.length === 1) parts.push(terms[0]);
            else parts.push("developer");
        } else {
            parts.push(filters.query);
        }
    } else {
        parts.push("developer");
    }
    if (filters.cities?.length) parts.push(`in ${filters.cities[0]}`);
    const result = parts.join(" ");

    return result;
}

function mapDatePosted(d: SearchFilters["datePosted"]): string {
    switch (d) {
        case "24h":
            return "today";
        case "3d":
            return "3days";
        case "7d":
            return "week";
        case "30d":
            return "month";
        default:
            return "all";
    }
}

function cacheKey(filters: SearchFilters): string {
    return JSON.stringify({
        q: filters.query ?? "",
        country: filters.countries?.[0] ?? "",
        city: filters.cities?.[0] ?? "",
        remote: filters.workSetups?.includes("Remote") ?? false,
        date: filters.datePosted ?? "all",
        page: filters.page ?? 1,
    });
}

export function isJSearchConfigured(): boolean {
    return Boolean(process.env.JSEARCH_API_KEY);
}

export async function fetchJSearchJobs(filters: SearchFilters): Promise<Job[]> {
    const apiKey = process.env.JSEARCH_API_KEY;
    if (!apiKey) {
        throw new Error("JSEARCH_API_KEY is not configured");
    }

    const key = cacheKey(filters);
    const cached = cache.get(key);
    if (cached && Date.now() - cached.at < CACHE_TTL_MS) {
        return cached.jobs;
    }

    const url = new URL(`https://${JSEARCH_HOST}/search-v2`);
    url.searchParams.set("query", buildQuery(filters));
    url.searchParams.set("page", String(filters.page ?? 1));
    url.searchParams.set("num_pages", "10");
    url.searchParams.set("date_posted", mapDatePosted(filters.datePosted));
    url.searchParams.set("enableBroadening", "true");

    if (
        filters.workSetups?.includes("Remote") &&
        filters.workSetups.length === 1
    ) {
        url.searchParams.set("remote_jobs_only", "true");
    }
    if (filters.employmentTypes?.length) {
        const mapped = filters.employmentTypes
            .map((t) => {
                if (t === "Full-Time") return "FULLTIME";
                if (t === "Part-Time") return "PARTTIME";
                if (t === "Contract") return "CONTRACTOR";
                if (t === "Internship") return "INTERN";
                return null;
            })
            .filter(Boolean)
            .join(",");
        if (mapped) url.searchParams.set("employment_types", mapped);
    }
    if (filters.countries?.length) {
        url.searchParams.set("country", filters.countries[0].toLowerCase());
    }

    const res = await fetch(url.toString(), {
        headers: {
            "X-RapidAPI-Key": apiKey,
            "X-RapidAPI-Host": JSEARCH_HOST,
            "Content-Type": "application/json",
        },
        next: { revalidate: 3600 },
    });

    if (!res.ok) {
        throw new Error(
            `JSearch request failed: ${res.status} ${res.statusText}`,
        );
    }

    const body = (await res.json()) as JSearchResponse;
    const rawJobs = extractJobsArray(body.data);
    const jobs = rawJobs
        .map(normalizeJSearchJob)
        .filter((j): j is Job => j !== null);

    cache.set(key, { at: Date.now(), jobs });
    return jobs;
}

export async function fetchJSearchJobById(
    id: string,
): Promise<JobDetails | null> {
    const apiKey = process.env.JSEARCH_API_KEY;
    if (!apiKey) throw new Error("JSEARCH_API_KEY is not configured");

    for (const entry of cache.values()) {
        const hit = entry.jobs.find((j) => j.id === id || j.externalId === id);
        if (hit)
            return {
                ...hit,
                responsibilities: [],
                requirements: [],
                benefits: [],
            };
    }

    const url = new URL(`https://${JSEARCH_HOST}/job-details`);
    url.searchParams.set("job_id", id);

    const res = await fetch(url.toString(), {
        headers: {
            "X-RapidAPI-Key": apiKey,
            "X-RapidAPI-Host": JSEARCH_HOST,
        },
        next: { revalidate: 3600 },
    });

    if (!res.ok) return null;
    const body = (await res.json()) as JSearchResponse;
    const raw = extractJobsArray(body.data)[0];
    if (!raw) return null;
    const normalized = normalizeJSearchJob(raw);
    if (!normalized) return null;

    return {
        ...normalized,
        responsibilities: raw.job_highlights?.Responsibilities ?? [],
        requirements: raw.job_highlights?.Qualifications ?? [],
        benefits: raw.job_highlights?.Benefits ?? [],
    };
}
