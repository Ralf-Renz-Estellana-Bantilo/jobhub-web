"use client";

import { IconX } from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import { useSearchStore } from "@/store";

type ChipKey =
    | "workSetups"
    | "employmentTypes"
    | "experienceLevels"
    | "providers"
    | "countries"
    | "datePosted"
    | "salary";

interface Chip {
    label: string;
    key: ChipKey;
    value?: string;
}

const DATE_LABEL: Record<string, string> = {
    "24h": "Last 24h",
    "3d": "Last 3d",
    "7d": "Last 7d",
    "30d": "Last 30d",
};

export function FilterChips() {
    const { filters, setFilters } = useSearchStore();

    const chips: Chip[] = [];

    filters.countries?.forEach((c) =>
        chips.push({ label: c, key: "countries", value: c }),
    );
    filters.workSetups?.forEach((ws) =>
        chips.push({ label: ws, key: "workSetups", value: ws }),
    );
    filters.employmentTypes?.forEach((et) =>
        chips.push({ label: et, key: "employmentTypes", value: et }),
    );
    filters.experienceLevels?.forEach((el) =>
        chips.push({ label: el, key: "experienceLevels", value: el }),
    );
    filters.providers?.forEach((p) =>
        chips.push({
            label: p.charAt(0).toUpperCase() + p.slice(1),
            key: "providers",
            value: p,
        }),
    );
    if (filters.datePosted) {
        chips.push({
            label: DATE_LABEL[filters.datePosted] ?? filters.datePosted,
            key: "datePosted",
        });
    }
    if (filters.salaryMin || filters.salaryMax) {
        const min = filters.salaryMin
            ? filters.salaryMin.toLocaleString()
            : "0";
        const max = filters.salaryMax
            ? filters.salaryMax.toLocaleString()
            : "∞";
        chips.push({ label: `${min}–${max}`, key: "salary" });
    }

    if (!chips.length) return null;

    const removeChip = (chip: Chip) => {
        if (chip.key === "salary") {
            setFilters({ salaryMin: undefined, salaryMax: undefined });
            return;
        }
        if (chip.key === "datePosted") {
            setFilters({ datePosted: undefined });
            return;
        }
        const current = filters[chip.key] as string[] | undefined;
        if (Array.isArray(current) && chip.value) {
            const next = current.filter((v) => v !== chip.value);
            setFilters({ [chip.key]: next.length ? next : undefined });
        } else {
            setFilters({ [chip.key]: undefined });
        }
    };

    const clearAll = () =>
        setFilters({
            countries: undefined,
            workSetups: undefined,
            employmentTypes: undefined,
            experienceLevels: undefined,
            providers: undefined,
            datePosted: undefined,
            salaryMin: undefined,
            salaryMax: undefined,
        });

    return (
        <div className="flex flex-wrap items-center gap-2">
            {chips.map((chip, i) => (
                <Badge
                    key={`${chip.key}-${chip.value ?? i}`}
                    variant="secondary"
                    className="cursor-pointer gap-1 pr-1.5 transition-colors hover:bg-destructive/10 hover:text-destructive"
                    onClick={() => removeChip(chip)}
                >
                    {chip.label}
                    <IconX className="h-3 w-3" />
                </Badge>
            ))}
            {chips.length > 1 && (
                <button
                    onClick={clearAll}
                    className="text-caption font-medium text-text-secondary hover:text-text-primary"
                >
                    Clear all
                </button>
            )}
        </div>
    );
}
