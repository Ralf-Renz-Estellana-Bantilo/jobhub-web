// ─────────────────────────────────────────────
// Core Job Types
// ─────────────────────────────────────────────

export type WorkSetup = "Remote" | "Hybrid" | "Onsite";
export type EmploymentType =
    "Full-Time" | "Part-Time" | "Contract" | "Internship" | "Freelance";
export type ExperienceLevel =
    "Entry" | "Junior" | "Mid" | "Senior" | "Lead" | "Principal";
export type ShiftSchedule =
    | "Morning"
    | "Mid Shift"
    | "Night Shift"
    | "Flexible"
    | "US Shift"
    | "AU Shift"
    | "UK Shift";
export type Currency = "USD" | "EUR" | "GBP" | "AUD" | "SGD" | "PHP";
export type JobProvider =
    | "indeed"
    | "linkedin"
    | "jobstreet"
    | "glassdoor"
    | "wellfound"
    | "remoteok"
    | "weworkremotely"
    | "kalibrr"
    | "foundit"
    | "bebee"
    | "trabajo"
    | "jobgether"
    | "jobrapido";

export interface Job {
    id: string;
    externalId: string;
    provider: JobProvider;
    title: string;
    company: string;
    companyLogo?: string;
    location: string;
    country?: string;
    city?: string;
    salaryMin?: number;
    salaryMax?: number;
    currency?: Currency;
    workSetup: WorkSetup;
    employmentType: EmploymentType;
    experienceLevel?: ExperienceLevel;
    shiftSchedule?: ShiftSchedule;
    description: string;
    skills: string[];
    tags: string[];
    url: string;
    postedDate: Date;
    expiresAt?: Date;
    isActive: boolean;
    // Computed
    matchScore?: number;
    isBookmarked?: boolean;
    isHidden?: boolean;
}

export interface JobDetails extends Job {
    responsibilities?: string[];
    requirements?: string[];
    benefits?: string[];
    aboutCompany?: string;
    applicationDeadline?: Date;
    teamSize?: string;
}

// ─────────────────────────────────────────────
// Search & Filter Types
// ─────────────────────────────────────────────

export interface SearchFilters {
    query?: string | string[];
    company?: string;
    salaryMin?: number;
    salaryMax?: number;
    countries?: string[];
    cities?: string[];
    workSetups?: WorkSetup[];
    providers?: JobProvider[];
    skills?: string[];
    employmentTypes?: EmploymentType[];
    experienceLevels?: ExperienceLevel[];
    shiftSchedules?: ShiftSchedule[];
    datePosted?: "24h" | "3d" | "7d" | "30d";
    page?: number;
    limit?: number;
    sortBy?: "relevance" | "date" | "salary" | "match";
}

export interface SearchResult {
    jobs: Job[];
    total: number;
    page: number;
    totalPages: number;
    hasMore: boolean;
}

// ─────────────────────────────────────────────
// User Preference Types
// ─────────────────────────────────────────────

export interface UserPreferences {
    id: string;
    userId: string;
    jobTitles: string[];
    skills: string[];
    salaryMin?: number;
    salaryMax?: number;
    currency: Currency;
    workSetups: WorkSetup[];
    employmentTypes: EmploymentType[];
    shiftSchedules: ShiftSchedule[];
    countries: string[];
    cities: string[];
    experienceLevels: ExperienceLevel[];
    industries: string[];
    excludedKeywords: string[];
    createdAt: Date;
    updatedAt: Date;
}

// ─────────────────────────────────────────────
// Notification Types
// ─────────────────────────────────────────────

export type NotificationType =
    | "NEW_JOB"
    | "SALARY_UPDATE"
    | "APPLICATION_VIEWED"
    | "DIGEST"
    | "WEEKLY_SUMMARY";

export interface Notification {
    id: string;
    userId: string;
    type: NotificationType;
    title: string;
    message: string;
    data?: Record<string, unknown>;
    read: boolean;
    createdAt: Date;
}

// ─────────────────────────────────────────────
// Dashboard Types
// ─────────────────────────────────────────────

export interface DashboardStats {
    jobsToday: number;
    remoteJobs: number;
    hybridJobs: number;
    averageSalary: number;
    newMatches: number;
    jobsByProvider: Record<string, number>;
    topSkills: Array<{ skill: string; count: number }>;
    topCompanies: Array<{ company: string; logo?: string; count: number }>;
    salaryTrend: Array<{ date: string; avg: number }>;
    jobsByWorkSetup: Array<{ name: string; value: number }>;
}

// ─────────────────────────────────────────────
// API Response Types
// ─────────────────────────────────────────────

export interface ApiResponse<T> {
    data: T;
    success: boolean;
    message?: string;
}

export interface ApiError {
    error: string;
    code?: string;
    details?: unknown;
}

// ─────────────────────────────────────────────
// Bookmark
// ─────────────────────────────────────────────

export interface Bookmark {
    id: string;
    userId: string;
    jobId: string;
    job: Job;
    createdAt: Date;
}
