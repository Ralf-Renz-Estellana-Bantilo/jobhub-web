import { describe, it, expect } from "vitest";
import { computeMatchScore } from "@/lib/matching";
import type { Job, UserPreferences } from "@/types";
import { subDays } from "date-fns";

const makeJob = (overrides: Partial<Job> = {}): Job => ({
    id: "j1",
    externalId: "ext_001",
    provider: "indeed",
    title: "Senior Frontend Engineer",
    company: "Acme Corp",
    location: "Remote",
    workSetup: "Remote",
    employmentType: "Full-Time",
    experienceLevel: "Senior",
    description: "Build stuff",
    skills: ["React", "TypeScript", "Next.js"],
    tags: [],
    url: "https://example.com/job",
    postedDate: subDays(new Date(), 1),
    isActive: true,
    salaryMin: 150000,
    salaryMax: 200000,
    currency: "USD",
    ...overrides,
});

const makePrefs = (
    overrides: Partial<UserPreferences> = {},
): UserPreferences => ({
    id: "pref_1",
    userId: "user_1",
    jobTitles: ["Frontend Developer", "React Developer"],
    skills: ["React", "TypeScript"],
    salaryMin: 140000,
    salaryMax: 210000,
    currency: "USD",
    workSetups: ["Remote"],
    employmentTypes: ["Full-Time"],
    shiftSchedules: [],
    countries: ["US"],
    cities: [],
    experienceLevels: ["Senior"],
    industries: [],
    excludedKeywords: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
});

describe("computeMatchScore", () => {
    it("returns a score between 0 and 100", () => {
        const score = computeMatchScore(makeJob(), makePrefs());
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(100);
    });

    it("returns 0 for jobs with excluded keywords in title", () => {
        const job = makeJob({ title: "PHP Developer" });
        const prefs = makePrefs({ excludedKeywords: ["PHP"] });
        expect(computeMatchScore(job, prefs)).toBe(0);
    });

    it("gives a high score to a perfect match", () => {
        const score = computeMatchScore(makeJob(), makePrefs());
        expect(score).toBeGreaterThan(75);
    });

    it("penalizes wrong work setup", () => {
        const onsiteJob = makeJob({ workSetup: "Onsite" });
        const prefs = makePrefs({ workSetups: ["Remote"] });
        const score = computeMatchScore(onsiteJob, prefs);
        expect(score).toBeLessThan(90);
    });
});
