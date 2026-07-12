"use client";

import Image from "next/image";
import {
    IconBuilding,
    IconMapPin,
    IconClock,
    IconExternalLink,
    IconBookmark,
    IconBookmarkFilled,
} from "@tabler/icons-react";
import { Badge, Button, Modal } from "@/design-system/components";
import { formatPostedDate, formatSalary, cn } from "@/lib/utils";
import { useJobsStore } from "@/store";
import type { Job } from "@/types";

interface JobDetailModalProps {
    job: Job | null;
    open: boolean;
    onClose: () => void;
}

export function JobDetailModal({ job, open, onClose }: JobDetailModalProps) {
    const { toggleBookmark, isBookmarked } = useJobsStore();

    if (!job) return null;

    const bookmarked = isBookmarked(job);

    return (
        <Modal open={open} onClose={onClose} size="xl" ariaLabel="Job details">
            <Modal.Header onClose={onClose}>
                <div className="flex min-w-0 items-center gap-3">
                    {job.companyLogo ? (
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-md border border-divider bg-surface-alt">
                            <Image
                                src={job.companyLogo}
                                alt={job.company}
                                fill
                                className="object-contain p-1"
                                unoptimized
                            />
                        </div>
                    ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-divider bg-surface-alt">
                            <IconBuilding className="h-4 w-4 text-text-secondary" />
                        </div>
                    )}
                    <div className="min-w-0">
                        <div className="truncate text-body font-semibold text-text-primary">
                            {job.title}
                        </div>
                        <div className="truncate text-caption text-text-secondary">
                            {job.company}
                        </div>
                    </div>
                </div>
            </Modal.Header>

            <Modal.Body className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-caption text-text-secondary">
                    <span className="inline-flex items-center gap-1">
                        <IconMapPin className="h-3.5 w-3.5" />
                        {job.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                        <IconClock className="h-3.5 w-3.5" />
                        {formatPostedDate(job.postedDate)}
                    </span>
                    {(job.salaryMin || job.salaryMax) && (
                        <span className="font-semibold text-primary-700">
                            {formatSalary(
                                job.salaryMin,
                                job.salaryMax,
                                job.currency,
                            )}
                        </span>
                    )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                    <Badge variant="info">{job.workSetup}</Badge>
                    <Badge variant="neutral">{job.employmentType}</Badge>
                    {job.experienceLevel && (
                        <Badge variant="neutral">{job.experienceLevel}</Badge>
                    )}
                    <Badge variant="neutral">
                        {job.provider.charAt(0).toUpperCase() +
                            job.provider.slice(1)}
                    </Badge>
                </div>

                {job.skills.length > 0 && (
                    <div>
                        <h3 className="mb-2 text-caption font-semibold uppercase tracking-wide text-text-secondary">
                            Skills
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                            {job.skills.map((s) => (
                                <Badge key={s} variant="neutral">
                                    {s}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}

                {job.description && (
                    <div>
                        <h3 className="mb-2 text-caption font-semibold uppercase tracking-wide text-text-secondary">
                            Description
                        </h3>
                        <p className="whitespace-pre-line text-small leading-relaxed text-text-secondary">
                            {job.description}
                        </p>
                    </div>
                )}

                {job.matchScore !== undefined && job.matchScore > 0 && (
                    <div className="rounded-md border border-primary-500/30 bg-primary-100 p-3 text-small text-primary-700">
                        <span className="font-bold">
                            {job.matchScore}% Match
                        </span>{" "}
                        based on your preferences.
                    </div>
                )}
            </Modal.Body>

            <Modal.Footer>
                <Button
                    variant="ghost"
                    onClick={() => {
                        void toggleBookmark(job);
                    }}
                    leftIcon={
                        bookmarked ? (
                            <IconBookmarkFilled
                                className={cn("h-4 w-4 text-primary-500")}
                            />
                        ) : (
                            <IconBookmark className="h-4 w-4" />
                        )
                    }
                >
                    {bookmarked ? "Saved" : "Save"}
                </Button>
                <div className="flex-1" />
                <Button variant="outline" onClick={onClose}>
                    Close
                </Button>
                <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary-500 px-4 text-body font-semibold text-text-inverse shadow-sm transition-colors hover:bg-primary-600 focus-visible:shadow-focus focus-visible:outline-none"
                >
                    View Original
                    <IconExternalLink className="h-4 w-4" />
                </a>
            </Modal.Footer>
        </Modal>
    );
}
