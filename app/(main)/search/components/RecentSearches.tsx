import { IconHistory } from "@tabler/icons-react";
import React from "react";

interface RecentSearchesProps {
    recentSearches: string[];
    handleQuery: (query: string) => void;
    clearRecentSearches: () => void;
}

const RecentSearches = ({
    recentSearches,
    handleQuery,
    clearRecentSearches,
}: RecentSearchesProps) => {
    return (
        <div>
            <div className="mb-2 flex items-center justify-between">
                <p className="text-small font-semibold text-text-primary">
                    Recent Searches
                </p>
                <button
                    onClick={clearRecentSearches}
                    className="text-caption text-text-secondary hover:text-text-primary"
                >
                    Clear all
                </button>
            </div>
            <div className="space-y-2">
                {recentSearches.map((s) => (
                    <button
                        key={s}
                        onClick={() => handleQuery(s)}
                        className="flex w-full items-center gap-3 rounded-md p-2 text-small text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
                    >
                        <IconHistory className="h-4 w-4" />
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default RecentSearches;
