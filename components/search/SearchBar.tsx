"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { IconSearch, IconMicrophone, IconX } from "@tabler/icons-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn, debounce } from "@/lib/utils";
import { useSearchStore } from "@/store";

interface SearchBarProps {
    placeholder?: string;
    className?: string;
    autoFocus?: boolean;
    value?: string;
    onSearch?: (query: string) => void;
}

export function SearchBar({
    placeholder = "Search roles, skills, or companies...",
    className,
    autoFocus,
    value,
    onSearch,
}: SearchBarProps) {
    const router = useRouter();
    const { filters, setFilters, addRecentSearch } = useSearchStore();
    const initialQuery = Array.isArray(filters.query)
        ? filters.query.join(" ")
        : (filters.query ?? "");
    const [localQuery, setLocalQuery] = useState(value ?? initialQuery);

    useEffect(() => {
        if (value !== undefined) setLocalQuery(value);
    }, [value]);

    const debouncedSearch = useCallback(
        // eslint-disable-next-line react-compiler/react-compiler
        debounce((q: string) => {
            setFilters({ query: q });
            if (onSearch) onSearch(q);
        }, 500),
        [],
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setLocalQuery(e.target.value);
        debouncedSearch(e.target.value);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (localQuery.trim()) {
            addRecentSearch(localQuery.trim());
            setFilters({ query: localQuery });
            router.push(`/search?q=${encodeURIComponent(localQuery)}`);
        }
    };

    const handleClear = () => {
        setLocalQuery("");
        setFilters({ query: "" });
        if (onSearch) onSearch("");
    };

    return (
        <form onSubmit={handleSubmit} className={cn("relative", className)}>
            <IconSearch className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
                value={localQuery}
                onChange={handleChange}
                placeholder={placeholder}
                autoFocus={autoFocus}
                className="h-12 rounded-2xl border-border bg-muted/50 pl-10 pr-20 text-base"
                aria-label="Search jobs"
            />
            <div className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1">
                {localQuery && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={handleClear}
                        aria-label="Clear search"
                    >
                        <IconX className="h-3.5 w-3.5" />
                    </Button>
                )}
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    aria-label="Voice search"
                >
                    <IconMicrophone className="h-3.5 w-3.5" />
                </Button>
            </div>
        </form>
    );
}
