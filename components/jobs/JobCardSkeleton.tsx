import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function JobCardSkeleton({ className }: { className?: string }) {
    return (
        <div
            className={cn(
                "rounded-lg border border-border bg-surface p-4 shadow-sm",
                className,
            )}
        >
            <div className="flex items-start gap-3">
                <Skeleton className="h-12 w-12 rounded-md" />
                <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />
            </div>
            <div className="mt-3 flex gap-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-3 w-20" />
            </div>
            <div className="mt-3 flex gap-1.5">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
            </div>
            <div className="mt-3 flex items-center justify-between">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-7 w-24 rounded-md" />
            </div>
        </div>
    );
}

export function JobListSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="space-y-3" role="status" aria-label="Loading jobs">
            {Array.from({ length: count }).map((_, i) => (
                <JobCardSkeleton key={i} />
            ))}
        </div>
    );
}
