import { z } from "zod";

export const PreferencesSchema = z.object({
    jobTitles: z.array(z.string()).default([]),
    skills: z.array(z.string()).default([]),
    salaryMin: z.number().optional(),
    salaryMax: z.number().optional(),
    currency: z.enum(["USD", "EUR", "GBP", "AUD", "SGD", "PHP"]).default("PHP"),
    workSetups: z.array(z.enum(["Remote", "Hybrid", "Onsite"])).default([]),
    employmentTypes: z
        .array(
            z.enum([
                "Full-Time",
                "Part-Time",
                "Contract",
                "Internship",
                "Freelance",
            ]),
        )
        .default([]),
    shiftSchedules: z
        .array(
            z.enum([
                "Morning",
                "Mid Shift",
                "Night Shift",
                "Flexible",
                "US Shift",
                "AU Shift",
                "UK Shift",
            ]),
        )
        .default([]),
    countries: z.array(z.string()).default([]),
    cities: z.array(z.string()).default([]),
    experienceLevels: z
        .array(
            z.enum(["Entry", "Junior", "Mid", "Senior", "Lead", "Principal"]),
        )
        .default([]),
    industries: z.array(z.string()).default([]),
    excludedKeywords: z.array(z.string()).default([]),
});

const emptyToUndefined = <T extends z.ZodTypeAny>(schema: T) =>
    z.preprocess(
        (v) => (Array.isArray(v) && v.length === 0 ? undefined : v),
        schema.optional(),
    );

export const SearchFiltersSchema = z.object({
    query: z.string().optional(),
    company: z.string().optional(),
    salaryMin: z.coerce.number().optional(),
    salaryMax: z.coerce.number().optional(),
    countries: emptyToUndefined(z.array(z.string())),
    cities: emptyToUndefined(z.array(z.string())),
    workSetups: emptyToUndefined(
        z.array(z.enum(["Remote", "Hybrid", "Onsite"])),
    ),
    providers: emptyToUndefined(
        z.array(
            z.enum([
                "indeed",
                "linkedin",
                "jobstreet",
                "glassdoor",
                "wellfound",
                "remoteok",
                "weworkremotely",
                "kalibrr",
                "foundit",
            ]),
        ),
    ),
    skills: emptyToUndefined(z.array(z.string())),
    employmentTypes: emptyToUndefined(
        z.array(
            z.enum([
                "Full-Time",
                "Part-Time",
                "Contract",
                "Internship",
                "Freelance",
            ]),
        ),
    ),
    experienceLevels: emptyToUndefined(
        z.array(
            z.enum(["Entry", "Junior", "Mid", "Senior", "Lead", "Principal"]),
        ),
    ),
    shiftSchedules: emptyToUndefined(
        z.array(
            z.enum([
                "Morning",
                "Mid Shift",
                "Night Shift",
                "Flexible",
                "US Shift",
                "AU Shift",
                "UK Shift",
            ]),
        ),
    ),
    datePosted: z.enum(["24h", "3d", "7d", "30d"]).optional(),
    page: z.coerce.number().default(1),
    limit: z.coerce.number().default(20),
    sortBy: z
        .enum(["relevance", "date", "salary", "match"])
        .default("relevance"),
});

export type PreferencesInput = z.infer<typeof PreferencesSchema>;
export type SearchFiltersInput = z.infer<typeof SearchFiltersSchema>;
