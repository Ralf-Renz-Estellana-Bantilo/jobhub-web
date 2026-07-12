import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { formatDistanceToNow, format } from "date-fns";
import type { Currency } from "@/types";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export const CURRENCY_SYMBOL: Record<Currency, string> = {
    USD: "$",
    EUR: "€",
    GBP: "£",
    AUD: "A$",
    SGD: "S$",
    PHP: "₱",
};

export function formatSalary(
    min?: number,
    max?: number,
    currency = "USD",
): string {
    if (!min && !max) return "Salary not specified";
    const fmt = (n: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency,
            maximumFractionDigits: 0,
            notation: "compact",
        }).format(n);

    if (min && max) return `${fmt(min)} – ${fmt(max)}`;
    if (min) return `From ${fmt(min)}`;
    return `Up to ${fmt(max!)}`;
}

export function formatPostedDate(date: Date | string): string {
    return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function formatDate(date: Date | string, pattern = "MMM d, yyyy") {
    return format(new Date(date), pattern);
}

export function slugify(text: string) {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

export function truncate(text: string, maxLength: number) {
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}...`;
}

export function debounce<Args extends unknown[]>(
    fn: (...args: Args) => unknown,
    ms: number,
): (...args: Args) => void {
    let timer: ReturnType<typeof setTimeout>;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), ms);
    };
}

export function buildSearchParams(
    params: Record<string, string | number | boolean | string[] | undefined>,
): URLSearchParams {
    const sp = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
        if (value === undefined || value === null) continue;
        if (Array.isArray(value)) {
            value.forEach((v) => sp.append(key, String(v)));
        } else {
            sp.set(key, String(value));
        }
    }
    return sp;
}

export function getInitials(name?: string | null) {
    if (!name) return "?";
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}
