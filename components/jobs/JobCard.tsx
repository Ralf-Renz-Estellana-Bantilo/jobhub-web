"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
    IconBookmark,
    IconBookmarkFilled,
    IconMapPin,
    IconClock,
    IconExternalLink,
    IconEyeOff,
    IconShare2,
    IconBuilding,
    IconBolt,
    IconHome,
    IconBuildingSkyscraper,
    IconArrowsShuffle,
} from "@tabler/icons-react";
import type { WorkSetup } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatSalary, formatPostedDate, cn } from "@/lib/utils";
import { useJobsStore } from "@/store";
import type { Job } from "@/types";

const PROVIDER_STYLES: Record<string, string> = {
    indeed: "bg-info-bg    text-info    border-info/30",
    linkedin: "bg-info-bg    text-info    border-info/30",
    jobstreet: "bg-primary-100 text-primary-700 border-primary-500/30",
    glassdoor: "bg-success-bg text-success border-success/30",
    wellfound: "bg-warning-bg text-warning border-warning/30",
};

const WORK_SETUP_META: Record<
    WorkSetup,
    { icon: React.ElementType; className: string }
> = {
    Remote: {
        icon: IconHome,
        className: "border-primary-500/30 bg-primary-100 text-primary-700",
    },
    Hybrid: {
        icon: IconArrowsShuffle,
        className: "border-warning/30 bg-warning-bg text-warning",
    },
    Onsite: {
        icon: IconBuildingSkyscraper,
        className: "border-border bg-surface-alt text-text-secondary",
    },
};

interface JobCardProps {
    job: Job;
    compact?: boolean;
    className?: string;
    onSelect?: (job: Job) => void;
}

export function JobCard({
    job,
    compact = false,
    className,
    onSelect,
}: JobCardProps) {
    const { toggleBookmark, hideJob, isBookmarked } = useJobsStore();
    const bookmarked = isBookmarked(job);

    const handleCardClick = () => {
        if (onSelect) {
            onSelect(job);
            return;
        }
        window.open(job.url, "_blank", "noopener,noreferrer");
    };
    const handleOpenOriginal = (e: React.MouseEvent) => {
        e.stopPropagation();
        window.open(job.url, "_blank", "noopener,noreferrer");
    };
    const stop = (fn: () => void) => (e: React.MouseEvent) => {
        e.stopPropagation();
        fn();
    };
    const handleShare = async (e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await navigator.share({ title: job.title, url: job.url });
        } catch {
            await navigator.clipboard.writeText(job.url);
        }
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            onClick={handleCardClick}
            className={cn(
                "group relative flex cursor-pointer flex-col gap-3",
                "rounded-lg border border-border bg-surface p-4 shadow-sm",
                "transition-[border-color,box-shadow] duration-fast ease-out",
                "hover:border-primary-500/40 hover:shadow-md",
                "focus-visible:shadow-focus focus-visible:outline-none",
                className,
            )}
            role="article"
            aria-label={`${job.title} at ${job.company}`}
            tabIndex={0}
        >
            {/* Header */}
            <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                    {job.companyLogo ? (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-border bg-surface-alt">
                            <Image
                                src={job.companyLogo}
                                alt={job.company}
                                fill
                                className="object-contain p-1"
                                unoptimized
                            />
                        </div>
                    ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-border bg-surface-alt">
                            <IconBuilding className="h-5 w-5 text-icon" />
                        </div>
                    )}
                    <div className="min-w-0">
                        <h3 className="truncate font-semibold leading-tight text-text-primary transition-colors group-hover:text-primary-500">
                            {job.title}
                        </h3>
                        <p className="truncate text-small text-text-secondary">
                            {job.company}
                        </p>
                    </div>
                </div>

                {job.matchScore !== undefined && job.matchScore > 0 && (
                    <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary-100 px-2 py-0.5 text-caption font-bold text-primary-700">
                        <IconBolt className="h-3 w-3" />
                        {job.matchScore}% Match
                    </div>
                )}
            </div>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 text-caption text-text-secondary">
                <div className="flex items-center gap-1">
                    <IconMapPin className="h-3 w-3" />
                    <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                    <IconClock className="h-3 w-3" />
                    <span>{formatPostedDate(job.postedDate)}</span>
                </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-1.5">
                {(() => {
                    const meta = WORK_SETUP_META[job.workSetup];
                    if (!meta) return null;
                    const Icon = meta.icon;
                    return (
                        <Badge className={cn("gap-1", meta.className)}>
                            <Icon className="h-3 w-3" />
                            {job.workSetup}
                        </Badge>
                    );
                })()}
                <Badge
                    className={cn(
                        "border",
                        PROVIDER_STYLES[job.provider] ??
                            "border-border bg-surface-alt text-text-secondary",
                    )}
                >
                    {job.provider.charAt(0).toUpperCase() +
                        job.provider.slice(1)}
                </Badge>
                <Badge variant="outline">{job.employmentType}</Badge>
                {job.experienceLevel && (
                    <Badge variant="secondary">{job.experienceLevel}</Badge>
                )}
            </div>

            {/* Skills */}
            {!compact && job.skills.length > 0 && (
                <div className="flex flex-wrap gap-1">
                    {job.skills.slice(0, 4).map((skill) => (
                        <Badge key={skill} variant="skill">
                            {skill}
                        </Badge>
                    ))}
                    {job.skills.length > 4 && (
                        <span className="self-center text-caption text-text-secondary">
                            +{job.skills.length - 4}
                        </span>
                    )}
                </div>
            )}

            {/* Footer */}
            <div className="flex items-center justify-between">
                {job.salaryMin || job.salaryMax ? (
                    <span className="text-small font-semibold text-primary-700">
                        {formatSalary(
                            job.salaryMin,
                            job.salaryMax,
                            job.currency,
                        )}
                    </span>
                ) : (
                    <span className="text-caption text-text-secondary">
                        Salary not listed
                    </span>
                )}

                <div className="flex items-center gap-1 opacity-0 transition-opacity focus-within:opacity-100 group-hover:opacity-100">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={handleShare}
                        aria-label="Share job"
                    >
                        <IconShare2 className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={stop(() => hideJob(job.id))}
                        aria-label="Hide job"
                    >
                        <IconEyeOff className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className={cn(
                            "h-8 w-8",
                            bookmarked && "text-primary-500",
                        )}
                        onClick={stop(() => {
                            void toggleBookmark(job);
                        })}
                        aria-label={
                            bookmarked ? "Remove bookmark" : "Bookmark job"
                        }
                    >
                        {bookmarked ? (
                            <IconBookmarkFilled className="h-3.5 w-3.5" />
                        ) : (
                            <IconBookmark className="h-3.5 w-3.5" />
                        )}
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={handleOpenOriginal}
                        aria-label="Open original job posting"
                    >
                        <IconExternalLink className="h-3.5 w-3.5" />
                    </Button>
                </div>
            </div>
        </motion.div>
    );
}
