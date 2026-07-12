"use client";

import { useEffect, useState } from "react";
import { Button, Modal } from "@/design-system/components";
import { cn } from "@/lib/utils";
import type {
    EmploymentType,
    ExperienceLevel,
    JobProvider,
    SearchFilters,
    WorkSetup,
} from "@/types";
import { IconAdjustmentsHorizontal } from "@tabler/icons-react";

const COUNTRY_OPTIONS: { code: string; name: string; flag: string }[] = [
    { code: "PH", name: "Philippines", flag: "🇵🇭" },
    { code: "US", name: "United States", flag: "🇺🇸" },
    { code: "UK", name: "United Kingdom", flag: "🇬🇧" },
    { code: "CA", name: "Canada", flag: "🇨🇦" },
    { code: "AU", name: "Australia", flag: "🇦🇺" },
    { code: "SG", name: "Singapore", flag: "🇸🇬" },
    { code: "MY", name: "Malaysia", flag: "🇲🇾" },
    { code: "ID", name: "Indonesia", flag: "🇮🇩" },
    { code: "IN", name: "India", flag: "🇮🇳" },
    { code: "JP", name: "Japan", flag: "🇯🇵" },
    { code: "NZ", name: "New Zealand", flag: "🇳🇿" },
    { code: "AE", name: "UAE", flag: "🇦🇪" },
];

const WORK_SETUPS: WorkSetup[] = ["Remote", "Hybrid", "Onsite"];
const EMPLOYMENT_TYPES: EmploymentType[] = [
    "Full-Time",
    "Part-Time",
    "Contract",
    "Internship",
    "Freelance",
];
const EXPERIENCE_LEVELS: ExperienceLevel[] = [
    "Entry",
    "Junior",
    "Mid",
    "Senior",
    "Lead",
    "Principal",
];
const PROVIDERS: JobProvider[] = [
    "linkedin",
    "indeed",
    "jobstreet",
    "glassdoor",
    "wellfound",
    "remoteok",
    "weworkremotely",
    "kalibrr",
    "foundit",
];
const DATE_OPTIONS: {
    value: NonNullable<SearchFilters["datePosted"]>;
    label: string;
}[] = [
    { value: "24h", label: "24h" },
    { value: "3d", label: "3d" },
    { value: "7d", label: "7d" },
    { value: "30d", label: "30d" },
];

type Draft = {
    countries: string[];
    workSetups: WorkSetup[];
    employmentTypes: EmploymentType[];
    experienceLevels: ExperienceLevel[];
    providers: JobProvider[];
    datePosted: SearchFilters["datePosted"];
    salaryMin: number;
    salaryMax: number;
};

const EMPTY_DRAFT: Draft = {
    countries: [],
    workSetups: [],
    employmentTypes: [],
    experienceLevels: [],
    providers: [],
    datePosted: undefined,
    salaryMin: 0,
    salaryMax: 0,
};

function fromFilters(f: SearchFilters): Draft {
    return {
        countries: f.countries ?? [],
        workSetups: f.workSetups ?? [],
        employmentTypes: f.employmentTypes ?? [],
        experienceLevels: f.experienceLevels ?? [],
        providers: f.providers ?? [],
        datePosted: f.datePosted,
        salaryMin: f.salaryMin ?? 0,
        salaryMax: f.salaryMax ?? 0,
    };
}

const chipBase =
    "rounded-full border px-3 h-8 text-caption font-medium transition-colors";
const chipActive = "border-primary-500 bg-primary-100 text-primary-700";
const chipInactive =
    "border-divider text-text-secondary hover:border-primary-500 hover:text-primary-500";

interface SearchFilterSheetProps {
    open: boolean;
    onClose: () => void;
    filters: SearchFilters;
    onApply: (patch: Partial<SearchFilters>) => void;
}

function toggle<T>(arr: T[], value: T): T[] {
    return arr.includes(value)
        ? arr.filter((v) => v !== value)
        : [...arr, value];
}

export function SearchFilterSheet({
    open,
    onClose,
    filters,
    onApply,
}: SearchFilterSheetProps) {
    const [draft, setDraft] = useState<Draft>(fromFilters(filters));

    useEffect(() => {
        if (open) setDraft(fromFilters(filters));
    }, [open, filters]);

    const activeCount =
        draft.countries.length +
        draft.workSetups.length +
        draft.employmentTypes.length +
        draft.experienceLevels.length +
        draft.providers.length +
        (draft.datePosted ? 1 : 0) +
        (draft.salaryMin > 0 || draft.salaryMax > 0 ? 1 : 0);

    const handleApply = () => {
        onApply({
            countries: draft.countries.length ? draft.countries : undefined,
            workSetups: draft.workSetups.length ? draft.workSetups : undefined,
            employmentTypes: draft.employmentTypes.length
                ? draft.employmentTypes
                : undefined,
            experienceLevels: draft.experienceLevels.length
                ? draft.experienceLevels
                : undefined,
            providers: draft.providers.length ? draft.providers : undefined,
            datePosted: draft.datePosted,
            salaryMin: draft.salaryMin > 0 ? draft.salaryMin : undefined,
            salaryMax: draft.salaryMax > 0 ? draft.salaryMax : undefined,
        });
        onClose();
    };

    const handleReset = () => setDraft(EMPTY_DRAFT);

    return (
        <Modal open={open} onClose={onClose} size="xl" ariaLabel="Filter jobs">
            <Modal.Header onClose={onClose}>
                <div className="flex items-center gap-2">
                    <IconAdjustmentsHorizontal className="h-6 w-6" />
                    <span>Filters</span>
                    {activeCount > 0 && (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-500 px-1.5 text-caption font-bold text-text-inverse">
                            {activeCount}
                        </span>
                    )}
                </div>
            </Modal.Header>

            <Modal.Body className="space-y-6">
                <section>
                    <h3 className="mb-2 text-small font-semibold text-text-primary">
                        Countries
                    </h3>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {COUNTRY_OPTIONS.map(({ code, name, flag }) => {
                            const active = draft.countries.includes(code);
                            return (
                                <button
                                    key={code}
                                    type="button"
                                    onClick={() =>
                                        setDraft((d) => ({
                                            ...d,
                                            countries: toggle(
                                                d.countries,
                                                code,
                                            ),
                                        }))
                                    }
                                    className={cn(
                                        "flex items-center gap-2 rounded-md border px-3 py-2 text-small font-medium transition-colors",
                                        active
                                            ? "border-primary-500 bg-primary-100 text-primary-700"
                                            : "border-divider bg-surface text-text-primary hover:border-primary-500/50",
                                    )}
                                >
                                    <span
                                        aria-hidden
                                        className="text-h4 leading-none"
                                    >
                                        {flag}
                                    </span>
                                    <span className="truncate">{name}</span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section>
                    <h3 className="mb-2 text-small font-semibold text-text-primary">
                        Salary Range (per month)
                    </h3>
                    <div className="flex items-center justify-between text-small">
                        <span className="font-bold text-text-primary">
                            {draft.salaryMin.toLocaleString()}
                        </span>
                        <span className="text-text-secondary">to</span>
                        <span className="font-bold text-text-primary">
                            {draft.salaryMax > 0
                                ? draft.salaryMax.toLocaleString()
                                : "Any"}
                        </span>
                    </div>
                    <div className="mt-2 space-y-2">
                        <label className="text-caption text-text-secondary">
                            Min
                        </label>
                        <input
                            type="range"
                            min={0}
                            max={300000}
                            step={5000}
                            value={draft.salaryMin}
                            onChange={(e) =>
                                setDraft((d) => ({
                                    ...d,
                                    salaryMin: Math.min(
                                        Number(e.target.value),
                                        d.salaryMax || 500000,
                                    ),
                                }))
                            }
                            className="w-full accent-primary-500"
                        />
                        <label className="text-caption text-text-secondary">
                            Max
                        </label>
                        <input
                            type="range"
                            min={0}
                            max={500000}
                            step={5000}
                            value={draft.salaryMax}
                            onChange={(e) =>
                                setDraft((d) => ({
                                    ...d,
                                    salaryMax: Math.max(
                                        Number(e.target.value),
                                        d.salaryMin,
                                    ),
                                }))
                            }
                            className="w-full accent-primary-500"
                        />
                    </div>
                </section>

                <section>
                    <h3 className="mb-2 text-small font-semibold text-text-primary">
                        Work Setup
                    </h3>
                    <div className="grid grid-cols-3 gap-2">
                        {WORK_SETUPS.map((w) => {
                            const active = draft.workSetups.includes(w);
                            return (
                                <button
                                    key={w}
                                    type="button"
                                    onClick={() =>
                                        setDraft((d) => ({
                                            ...d,
                                            workSetups: toggle(d.workSetups, w),
                                        }))
                                    }
                                    className={cn(
                                        "rounded-md border py-2 text-small font-medium transition-colors",
                                        active
                                            ? "border-primary-500 bg-primary-100 text-primary-700"
                                            : "border-divider text-text-secondary hover:border-primary-500/50",
                                    )}
                                >
                                    {w}
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section>
                    <h3 className="mb-2 text-small font-semibold text-text-primary">
                        Employment Type
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {EMPLOYMENT_TYPES.map((t) => {
                            const active = draft.employmentTypes.includes(t);
                            return (
                                <button
                                    key={t}
                                    type="button"
                                    onClick={() =>
                                        setDraft((d) => ({
                                            ...d,
                                            employmentTypes: toggle(
                                                d.employmentTypes,
                                                t,
                                            ),
                                        }))
                                    }
                                    className={cn(
                                        chipBase,
                                        active ? chipActive : chipInactive,
                                    )}
                                >
                                    {t}
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section>
                    <h3 className="mb-2 text-small font-semibold text-text-primary">
                        Experience Level
                    </h3>
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                        {EXPERIENCE_LEVELS.map((l) => {
                            const active = draft.experienceLevels.includes(l);
                            return (
                                <button
                                    key={l}
                                    type="button"
                                    onClick={() =>
                                        setDraft((d) => ({
                                            ...d,
                                            experienceLevels: toggle(
                                                d.experienceLevels,
                                                l,
                                            ),
                                        }))
                                    }
                                    className={cn(
                                        "rounded-md border py-2 text-caption font-medium transition-colors",
                                        active
                                            ? "border-primary-500 bg-primary-100 text-primary-700"
                                            : "border-divider text-text-secondary hover:border-primary-500/50",
                                    )}
                                >
                                    {l}
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section>
                    <h3 className="mb-2 text-small font-semibold text-text-primary">
                        Providers
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        {PROVIDERS.map((p) => {
                            const active = draft.providers.includes(p);
                            return (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() =>
                                        setDraft((d) => ({
                                            ...d,
                                            providers: toggle(d.providers, p),
                                        }))
                                    }
                                    className={cn(
                                        chipBase,
                                        active ? chipActive : chipInactive,
                                    )}
                                >
                                    {p.charAt(0).toUpperCase() + p.slice(1)}
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section>
                    <h3 className="mb-2 text-small font-semibold text-text-primary">
                        Date Posted
                    </h3>
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() =>
                                setDraft((d) => ({
                                    ...d,
                                    datePosted: undefined,
                                }))
                            }
                            className={cn(
                                chipBase,
                                !draft.datePosted ? chipActive : chipInactive,
                            )}
                        >
                            Any
                        </button>
                        {DATE_OPTIONS.map((d) => {
                            const active = draft.datePosted === d.value;
                            return (
                                <button
                                    key={d.value}
                                    type="button"
                                    onClick={() =>
                                        setDraft((prev) => ({
                                            ...prev,
                                            datePosted: d.value,
                                        }))
                                    }
                                    className={cn(
                                        chipBase,
                                        active ? chipActive : chipInactive,
                                    )}
                                >
                                    {d.label}
                                </button>
                            );
                        })}
                    </div>
                </section>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="ghost" onClick={handleReset}>
                    Reset
                </Button>
                <div className="flex-1" />
                <Button variant="outline" onClick={onClose}>
                    Cancel
                </Button>
                <Button onClick={handleApply} className="text-white">
                    Apply{activeCount > 0 ? ` (${activeCount})` : ""}
                </Button>
            </Modal.Footer>
        </Modal>
    );
}
