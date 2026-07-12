import type { Currency, Job, UserPreferences } from "@/types";

export function hydratePreferences(
    partial: Partial<UserPreferences>,
): UserPreferences {
    return {
        id: partial.id ?? "local",
        userId: partial.userId ?? "local",
        jobTitles: partial.jobTitles ?? [],
        skills: partial.skills ?? [],
        salaryMin: partial.salaryMin,
        salaryMax: partial.salaryMax,
        currency: (partial.currency as Currency) ?? "PHP",
        workSetups: partial.workSetups ?? [],
        employmentTypes: partial.employmentTypes ?? [],
        shiftSchedules: partial.shiftSchedules ?? [],
        countries: partial.countries?.length ? partial.countries : ["PH"],
        cities: partial.cities ?? [],
        experienceLevels: partial.experienceLevels ?? [],
        industries: partial.industries ?? [],
        excludedKeywords: partial.excludedKeywords ?? [],
        createdAt: partial.createdAt ?? new Date(),
        updatedAt: partial.updatedAt ?? new Date(),
    };
}

export function hasMeaningfulPrefs(prefs: Partial<UserPreferences>): boolean {
    return Boolean(
        prefs.jobTitles?.length ||
        prefs.skills?.length ||
        prefs.workSetups?.length ||
        prefs.employmentTypes?.length ||
        prefs.experienceLevels?.length ||
        prefs.countries?.length ||
        prefs.salaryMin ||
        prefs.salaryMax ||
        prefs.excludedKeywords?.length,
    );
}

// ─────────────────────────────────────────────
// AI Matching Engine
// Scoring weights (must sum to 1.0)
// ─────────────────────────────────────────────

const WEIGHTS = {
    title: 0.4,
    skills: 0.25,
    salary: 0.15,
    workSetup: 0.1,
    experience: 0.05,
    location: 0.05,
} as const;

function titleScore(job: Job, prefs: UserPreferences): number {
    if (!prefs.jobTitles.length) return 1;
    const jobTitle = job.title.toLowerCase();
    const scores = prefs.jobTitles.map((t) => {
        const prefTitle = t.toLowerCase();
        if (jobTitle === prefTitle) return 1;
        if (jobTitle.includes(prefTitle) || prefTitle.includes(jobTitle))
            return 0.8;
        const words = prefTitle.split(/\s+/);
        const matchedWords = words.filter((w) => jobTitle.includes(w));
        return (matchedWords.length / words.length) * 0.6;
    });
    return Math.max(...scores);
}

function skillsScore(job: Job, prefs: UserPreferences): number {
    if (!prefs.skills.length) return 1;
    if (!job.skills.length) return 0.5;
    const jobSkills = job.skills.map((s) => s.toLowerCase());
    const prefSkills = prefs.skills.map((s) => s.toLowerCase());
    const matched = prefSkills.filter((s) =>
        jobSkills.some((js) => js.includes(s) || s.includes(js)),
    );
    return matched.length / prefSkills.length;
}

function salaryScore(job: Job, prefs: UserPreferences): number {
    if (!prefs.salaryMin && !prefs.salaryMax) return 1;
    if (!job.salaryMin && !job.salaryMax) return 0.5;

    const jobMid =
        ((job.salaryMin ?? 0) + (job.salaryMax ?? job.salaryMin ?? 0)) / 2;
    const prefMin = prefs.salaryMin ?? 0;
    const prefMax = prefs.salaryMax ?? Infinity;

    if (jobMid >= prefMin && jobMid <= prefMax) return 1;
    if (jobMid >= prefMin * 0.85 && jobMid <= prefMax * 1.15) return 0.7;
    if (jobMid >= prefMin * 0.7) return 0.4;
    return 0.1;
}

function workSetupScore(job: Job, prefs: UserPreferences): number {
    if (!prefs.workSetups.length) return 1;
    return prefs.workSetups.includes(job.workSetup) ? 1 : 0;
}

function experienceScore(job: Job, prefs: UserPreferences): number {
    if (!prefs.experienceLevels.length || !job.experienceLevel) return 1;
    return prefs.experienceLevels.includes(job.experienceLevel) ? 1 : 0.3;
}

function locationScore(job: Job, prefs: UserPreferences): number {
    if (job.workSetup === "Remote") return 1;
    if (!prefs.countries.length && !prefs.cities.length) return 1;
    const countryMatch =
        prefs.countries.length === 0 ||
        (job.country && prefs.countries.includes(job.country));
    const cityMatch =
        prefs.cities.length === 0 ||
        (job.city &&
            prefs.cities.some((c) =>
                job.city!.toLowerCase().includes(c.toLowerCase()),
            ));
    if (countryMatch && cityMatch) return 1;
    if (countryMatch) return 0.6;
    return 0.2;
}

function hasExcludedKeyword(job: Job, prefs: UserPreferences): boolean {
    if (!prefs.excludedKeywords.length) return false;
    const text =
        `${job.title} ${job.description} ${job.skills.join(" ")}`.toLowerCase();
    return prefs.excludedKeywords.some((kw) => text.includes(kw.toLowerCase()));
}

export function computeMatchScore(job: Job, prefs: UserPreferences): number {
    if (hasExcludedKeyword(job, prefs)) return 0;

    const score =
        titleScore(job, prefs) * WEIGHTS.title +
        skillsScore(job, prefs) * WEIGHTS.skills +
        salaryScore(job, prefs) * WEIGHTS.salary +
        workSetupScore(job, prefs) * WEIGHTS.workSetup +
        experienceScore(job, prefs) * WEIGHTS.experience +
        locationScore(job, prefs) * WEIGHTS.location;

    return Math.round(score * 100);
}

export function sortByMatch(jobs: Job[], prefs: UserPreferences): Job[] {
    return jobs
        .map((job) => ({ ...job, matchScore: computeMatchScore(job, prefs) }))
        .filter((job) => job.matchScore > 0)
        .sort((a, b) => b.matchScore - a.matchScore);
}

export function getMatchLabel(score: number): string {
    if (score >= 90) return "Excellent Match";
    if (score >= 75) return "Strong Match";
    if (score >= 60) return "Good Match";
    if (score >= 40) return "Fair Match";
    return "Weak Match";
}

export function getMatchColor(score: number): string {
    if (score >= 90) return "text-brand";
    if (score >= 75) return "text-green-400";
    if (score >= 60) return "text-yellow-400";
    if (score >= 40) return "text-orange-400";
    return "text-red-400";
}
