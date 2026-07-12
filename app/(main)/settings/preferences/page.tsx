"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    IconArrowLeft,
    IconPlus,
    IconX,
    IconCheck,
    IconRefresh,
} from "@tabler/icons-react";
import { Badge, Button, Card, Input } from "@/design-system/components";
import { cn } from "@/lib/utils";
import { usePreferencesStore, useUIStore } from "@/store";
import type {
    Currency,
    EmploymentType,
    ExperienceLevel,
    UserPreferences,
    WorkSetup,
} from "@/types";

const SUGGESTED_TITLES = [
    "Frontend Developer",
    "React Developer",
    "UI Engineer",
    "Software Engineer",
    "Full Stack Developer",
    "TypeScript Developer",
    "Backend Developer",
    "Product Designer",
    "Data Scientist",
    "Product Manager",
];
const SUGGESTED_SKILLS = [
    "React",
    "TypeScript",
    "Next.js",
    "Node.js",
    "Angular",
    "Vue",
    "Tailwind CSS",
    "GraphQL",
    "Docker",
    "AWS",
    "Python",
    "Go",
    "PostgreSQL",
    "Kubernetes",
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
const CURRENCIES: Currency[] = ["USD", "EUR", "GBP", "AUD", "SGD", "PHP"];
const CURRENCY_SYMBOLS: Record<Currency, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    AUD: "A$",
    SGD: "S$",
    PHP: "₱",
};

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

type FormState = {
    jobTitles: string[];
    skills: string[];
    salaryMin: number;
    salaryMax: number;
    currency: Currency;
    workSetups: WorkSetup[];
    employmentTypes: EmploymentType[];
    experienceLevels: ExperienceLevel[];
    countries: string[];
    excludedKeywords: string[];
};

const EMPTY_FORM: FormState = {
    jobTitles: [],
    skills: [],
    salaryMin: 60000,
    salaryMax: 200000,
    currency: "PHP",
    workSetups: [],
    employmentTypes: [],
    experienceLevels: [],
    countries: ["PH"],
    excludedKeywords: [],
};

function toFormState(prefs: Partial<UserPreferences>): FormState {
    return {
        jobTitles: prefs.jobTitles ?? EMPTY_FORM.jobTitles,
        skills: prefs.skills ?? EMPTY_FORM.skills,
        salaryMin: prefs.salaryMin ?? EMPTY_FORM.salaryMin,
        salaryMax: prefs.salaryMax ?? EMPTY_FORM.salaryMax,
        currency: prefs.currency ?? EMPTY_FORM.currency,
        workSetups: prefs.workSetups ?? EMPTY_FORM.workSetups,
        employmentTypes: prefs.employmentTypes ?? EMPTY_FORM.employmentTypes,
        experienceLevels: prefs.experienceLevels ?? EMPTY_FORM.experienceLevels,
        countries: prefs.countries?.length
            ? prefs.countries
            : EMPTY_FORM.countries,
        excludedKeywords: prefs.excludedKeywords ?? EMPTY_FORM.excludedKeywords,
    };
}

const chipBase =
    "rounded-full border px-3 py-1 text-caption font-medium transition-all";
const chipActive = "border-primary-500 bg-primary-100 text-primary-700";
const chipInactive =
    "border-divider text-text-secondary hover:border-primary-500 hover:text-primary-500";

export default function EditPreferencesPage() {
    const router = useRouter();
    const { setNavBarVisible } = useUIStore();
    const stored = usePreferencesStore((s) => s.preferences);
    const setPreferences = usePreferencesStore((s) => s.setPreferences);

    const initial = useMemo(() => toFormState(stored), [stored]);
    const [form, setForm] = useState<FormState>(initial);
    const [titleInput, setTitleInput] = useState("");
    const [keywordInput, setKeywordInput] = useState("");
    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    useEffect(() => {
        setForm(toFormState(stored));
    }, [stored]);

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const res = await fetch("/api/preferences");
                if (!res.ok) return;
                const { data } = await res.json();
                if (!data || cancelled) return;
                setPreferences({
                    ...data,
                    createdAt: data.createdAt
                        ? new Date(data.createdAt)
                        : undefined,
                    updatedAt: data.updatedAt
                        ? new Date(data.updatedAt)
                        : undefined,
                });
            } catch {}
        })();
        return () => {
            cancelled = true;
        };
    }, [setPreferences]);

    useEffect(() => {
        setNavBarVisible(false);
        return () => setNavBarVisible(true);
    }, [setNavBarVisible]);

    const dirty = useMemo(
        () => JSON.stringify(form) !== JSON.stringify(initial),
        [form, initial],
    );

    const addTitle = (title: string) => {
        const t = title.trim();
        if (!t || form.jobTitles.includes(t)) return;
        setForm({ ...form, jobTitles: [...form.jobTitles, t] });
        setTitleInput("");
    };
    const removeTitle = (title: string) =>
        setForm({
            ...form,
            jobTitles: form.jobTitles.filter((t) => t !== title),
        });

    const toggleSkill = (skill: string) =>
        setForm({
            ...form,
            skills: form.skills.includes(skill)
                ? form.skills.filter((s) => s !== skill)
                : [...form.skills, skill],
        });

    const toggleWorkSetup = (w: WorkSetup) =>
        setForm({
            ...form,
            workSetups: form.workSetups.includes(w)
                ? form.workSetups.filter((x) => x !== w)
                : [...form.workSetups, w],
        });

    const toggleEmployment = (e: EmploymentType) =>
        setForm({
            ...form,
            employmentTypes: form.employmentTypes.includes(e)
                ? form.employmentTypes.filter((x) => x !== e)
                : [...form.employmentTypes, e],
        });

    const toggleExperience = (l: ExperienceLevel) =>
        setForm({
            ...form,
            experienceLevels: form.experienceLevels.includes(l)
                ? form.experienceLevels.filter((x) => x !== l)
                : [...form.experienceLevels, l],
        });

    const toggleCountry = (code: string) =>
        setForm({
            ...form,
            countries: form.countries.includes(code)
                ? form.countries.filter((x) => x !== code)
                : [...form.countries, code],
        });

    const addKeyword = (kw: string) => {
        const k = kw.trim();
        if (!k || form.excludedKeywords.includes(k)) return;
        setForm({ ...form, excludedKeywords: [...form.excludedKeywords, k] });
        setKeywordInput("");
    };
    const removeKeyword = (kw: string) =>
        setForm({
            ...form,
            excludedKeywords: form.excludedKeywords.filter((k) => k !== kw),
        });

    const handleSave = async () => {
        const payload = {
            jobTitles: form.jobTitles,
            skills: form.skills,
            salaryMin: form.salaryMin,
            salaryMax: form.salaryMax,
            currency: form.currency,
            workSetups: form.workSetups,
            employmentTypes: form.employmentTypes,
            experienceLevels: form.experienceLevels,
            countries: form.countries.length ? form.countries : ["PH"],
            excludedKeywords: form.excludedKeywords,
        };

        setSaving(true);
        setSaveError(null);
        try {
            const res = await fetch("/api/preferences", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            if (!res.ok) {
                const msg =
                    res.status === 401
                        ? "You must be signed in to save preferences."
                        : `Failed to save (${res.status}).`;
                throw new Error(msg);
            }

            setPreferences({
                ...stored,
                ...payload,
                updatedAt: new Date(),
            });
            setSaved(true);
            router.push("/profile");
            setTimeout(() => setSaved(false), 2000);
        } catch (err) {
            setSaveError(
                err instanceof Error ? err.message : "Failed to save.",
            );
        } finally {
            setSaving(false);
        }
    };

    const handleReset = () => setForm(EMPTY_FORM);

    return (
        <div
            id="preferences-page"
            className="mx-auto max-w-2xl space-y-6 px-4 py-6 pb-32"
        >
            <div id="preferences-header" className="flex items-center gap-3">
                <Link
                    href="/profile"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-divider bg-surface text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
                    aria-label="Back"
                >
                    <IconArrowLeft className="h-4 w-4" />
                </Link>
                <div className="flex-1">
                    <h1 className="text-h2 font-bold text-text-primary">
                        Edit Preferences
                    </h1>
                    <p className="text-caption text-text-secondary">
                        Adjust these to tune your job recommendations.
                    </p>
                </div>
            </div>

            <Card id="section-job-titles" padding="md" className="space-y-3">
                <div>
                    <h2 className="text-small font-semibold text-text-primary">
                        Preferred Job Titles
                    </h2>
                    <p className="text-caption text-text-secondary">
                        Titles you want to see in your matches.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {form.jobTitles.map((t) => (
                        <Badge
                            key={t}
                            variant="info"
                            className="cursor-pointer gap-1 pr-1.5"
                            onClick={() => removeTitle(t)}
                        >
                            {t}
                            <IconX className="h-3 w-3" />
                        </Badge>
                    ))}
                </div>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        addTitle(titleInput);
                    }}
                    className="flex gap-2"
                >
                    <Input
                        value={titleInput}
                        onChange={(e) => setTitleInput(e.target.value)}
                        placeholder="Add a job title"
                    />
                    <Button
                        type="submit"
                        size="md"
                        variant="outline"
                        leftIcon={<IconPlus className="h-3.5 w-3.5" />}
                        disabled={!titleInput.trim()}
                    >
                        Add
                    </Button>
                </form>
                <div className="flex flex-wrap gap-1.5">
                    {SUGGESTED_TITLES.filter(
                        (t) => !form.jobTitles.includes(t),
                    ).map((t) => (
                        <button
                            key={t}
                            type="button"
                            onClick={() => addTitle(t)}
                            className="rounded-full border border-divider px-2.5 py-1 text-caption text-text-secondary transition-colors hover:border-primary-500 hover:text-primary-500"
                        >
                            + {t}
                        </button>
                    ))}
                </div>
            </Card>

            <Card id="section-skills" padding="md" className="space-y-3">
                <div>
                    <h2 className="text-small font-semibold text-text-primary">
                        Top Skills
                    </h2>
                    <p className="text-caption text-text-secondary">
                        Select the skills you want to match on.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {SUGGESTED_SKILLS.map((s) => (
                        <button
                            key={s}
                            type="button"
                            onClick={() => toggleSkill(s)}
                            className={cn(
                                chipBase,
                                form.skills.includes(s)
                                    ? chipActive
                                    : chipInactive,
                            )}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </Card>

            <Card id="section-salary" padding="md" className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h2 className="text-small font-semibold text-text-primary">
                            Salary Range
                        </h2>
                        <p className="text-caption text-text-secondary">
                            Monthly compensation you&apos;re targeting.
                        </p>
                    </div>
                    <select
                        value={form.currency}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                currency: e.target.value as Currency,
                            })
                        }
                        className="h-9 rounded-md border border-divider bg-surface px-2 text-caption font-medium text-text-primary"
                    >
                        {CURRENCIES.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="flex items-center justify-between text-small">
                    <span className="font-bold text-text-primary">
                        {CURRENCY_SYMBOLS[form.currency]}
                        {form.salaryMin.toLocaleString()}
                        <span className="font-normal text-text-secondary">
                            /mo
                        </span>
                    </span>
                    <span className="text-text-secondary">to</span>
                    <span className="font-bold text-text-primary">
                        {CURRENCY_SYMBOLS[form.currency]}
                        {form.salaryMax.toLocaleString()}
                        <span className="font-normal text-text-secondary">
                            /mo
                        </span>
                    </span>
                </div>
                <div className="space-y-2">
                    <label className="text-caption text-text-secondary">
                        Min
                    </label>
                    <input
                        type="range"
                        min={0}
                        max={300000}
                        step={5000}
                        value={form.salaryMin}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                salaryMin: Math.min(
                                    Number(e.target.value),
                                    form.salaryMax,
                                ),
                            })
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
                        value={form.salaryMax}
                        onChange={(e) =>
                            setForm({
                                ...form,
                                salaryMax: Math.max(
                                    Number(e.target.value),
                                    form.salaryMin,
                                ),
                            })
                        }
                        className="w-full accent-primary-500"
                    />
                </div>
            </Card>

            <Card id="section-work-setup" padding="md" className="space-y-3">
                <div>
                    <h2 className="text-small font-semibold text-text-primary">
                        Work Setup
                    </h2>
                    <p className="text-caption text-text-secondary">
                        Where you&apos;d like to work from.
                    </p>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    {WORK_SETUPS.map((w) => (
                        <button
                            key={w}
                            type="button"
                            onClick={() => toggleWorkSetup(w)}
                            className={cn(
                                "rounded-md border py-2.5 text-body font-medium transition-all",
                                form.workSetups.includes(w)
                                    ? "border-primary-500 bg-primary-100 text-primary-700"
                                    : "border-divider text-text-secondary hover:border-primary-500/50",
                            )}
                        >
                            {w}
                        </button>
                    ))}
                </div>
            </Card>

            <Card
                id="section-employment-type"
                padding="md"
                className="space-y-3"
            >
                <div>
                    <h2 className="text-small font-semibold text-text-primary">
                        Employment Type
                    </h2>
                    <p className="text-caption text-text-secondary">
                        What kind of engagement suits you.
                    </p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {EMPLOYMENT_TYPES.map((e) => (
                        <button
                            key={e}
                            type="button"
                            onClick={() => toggleEmployment(e)}
                            className={cn(
                                chipBase,
                                form.employmentTypes.includes(e)
                                    ? chipActive
                                    : chipInactive,
                            )}
                        >
                            {e}
                        </button>
                    ))}
                </div>
            </Card>

            <Card
                id="section-experience-level"
                padding="md"
                className="space-y-3"
            >
                <div>
                    <h2 className="text-small font-semibold text-text-primary">
                        Experience Level
                    </h2>
                    <p className="text-caption text-text-secondary">
                        Choose one or more seniority levels.
                    </p>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {EXPERIENCE_LEVELS.map((l) => (
                        <button
                            key={l}
                            type="button"
                            onClick={() => toggleExperience(l)}
                            className={cn(
                                "rounded-md border py-2 text-caption font-medium transition-all",
                                form.experienceLevels.includes(l)
                                    ? "border-primary-500 bg-primary-100 text-primary-700"
                                    : "border-divider text-text-secondary hover:border-primary-500/50",
                            )}
                        >
                            {l}
                        </button>
                    ))}
                </div>
            </Card>

            <Card id="section-countries" padding="md" className="space-y-3">
                <div>
                    <h2 className="text-small font-semibold text-text-primary">
                        Countries
                    </h2>
                    <p className="text-caption text-text-secondary">
                        Where you&apos;re open to working. Defaults to
                        Philippines if none selected.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {COUNTRY_OPTIONS.map(({ code, name, flag }) => {
                        const active = form.countries.includes(code);
                        return (
                            <button
                                key={code}
                                type="button"
                                onClick={() => toggleCountry(code)}
                                className={cn(
                                    "flex items-center gap-2 rounded-md border px-3 py-2 text-body font-medium transition-all",
                                    active
                                        ? "border-primary-500 bg-primary-100 text-primary-700"
                                        : "border-divider bg-surface text-text-primary hover:border-primary-500/50",
                                )}
                            >
                                <span
                                    className="text-h4 leading-none"
                                    aria-hidden
                                >
                                    {flag}
                                </span>
                                <span className="truncate text-small">
                                    {name}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </Card>

            <Card
                id="section-excluded-keywords"
                padding="md"
                className="space-y-3"
            >
                <div>
                    <h2 className="text-small font-semibold text-text-primary">
                        Excluded Keywords
                    </h2>
                    <p className="text-caption text-text-secondary">
                        Jobs containing these will be filtered out.
                    </p>
                </div>
                {form.excludedKeywords.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {form.excludedKeywords.map((kw) => (
                            <Badge
                                key={kw}
                                variant="neutral"
                                className="cursor-pointer gap-1 pr-1.5"
                                onClick={() => removeKeyword(kw)}
                            >
                                {kw}
                                <IconX className="h-3 w-3" />
                            </Badge>
                        ))}
                    </div>
                )}
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        addKeyword(keywordInput);
                    }}
                    className="flex gap-2"
                >
                    <Input
                        value={keywordInput}
                        onChange={(e) => setKeywordInput(e.target.value)}
                        placeholder="e.g. commission-only"
                    />
                    <Button
                        type="submit"
                        size="md"
                        variant="outline"
                        leftIcon={<IconPlus className="h-3.5 w-3.5" />}
                        disabled={!keywordInput.trim()}
                    >
                        Add
                    </Button>
                </form>
            </Card>

            <div
                id="preferences-footer"
                className="fixed bottom-0 left-0 right-0 z-40 border-t border-divider bg-surface/95 px-4 py-3 backdrop-blur-md md:bottom-0 md:pl-64"
            >
                <div className="mx-auto flex max-w-2xl items-center gap-2">
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={handleReset}
                        leftIcon={<IconRefresh className="h-4 w-4" />}
                    >
                        Reset
                    </Button>
                    <div className="flex-1" />
                    {saved && (
                        <span className="flex items-center gap-1 text-caption font-medium text-success">
                            <IconCheck className="h-3.5 w-3.5" />
                            Saved
                        </span>
                    )}
                    {saveError && (
                        <span className="text-caption font-medium text-danger">
                            {saveError}
                        </span>
                    )}
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.push("/profile")}
                        disabled={saving}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        onClick={handleSave}
                        className="text-white"
                        disabled={!dirty || saving}
                        leftIcon={<IconCheck className="h-4 w-4 text-white" />}
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
