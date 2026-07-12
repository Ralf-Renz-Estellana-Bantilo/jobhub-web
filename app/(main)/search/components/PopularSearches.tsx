import React from "react";

const POPULAR_SEARCHES = [
    "UI Engineer",
    "React Developer",
    "Software Engineer",
    "Frontend Developer",
    "Fullstack Developer",
];

interface PopularSearchesProps {
    handleQuery: (query: string) => void;
}

const PopularSearches = ({ handleQuery }: PopularSearchesProps) => {
    return (
        <div>
            <p className="mb-2 text-caption font-semibold uppercase tracking-wider text-text-secondary">
                Popular Searches
            </p>
            <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((s) => (
                    <button
                        key={s}
                        onClick={() => handleQuery(s)}
                        className="rounded-full border border-primary-500/30 bg-primary-100 px-3 py-1 text-small text-primary-700 transition-colors hover:bg-primary-100/70"
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PopularSearches;
