import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
    IconMapPin,
    IconCurrencyDollar,
    IconBuilding,
    IconExternalLink,
    IconBookmark,
    IconShare2,
    IconArrowLeft,
} from "@tabler/icons-react";
import { Badge, Card } from "@/design-system/components";
import { MOCK_JOBS } from "@/lib/mock-data";
import { formatSalary, formatPostedDate } from "@/lib/utils";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    const job = MOCK_JOBS.find((j) => j.id === id);
    if (!job) return { title: "Job Not Found" };
    return {
        title: `${job.title} at ${job.company}`,
        description: job.description.slice(0, 160),
    };
}

const iconButtonClass =
    "flex h-10 w-10 items-center justify-center rounded-full border border-divider bg-surface text-text-secondary hover:text-text-primary hover:bg-surface-hover transition-colors";

export default async function JobDetailPage({ params }: Props) {
    const { id } = await params;
    const job = MOCK_JOBS.find((j) => j.id === id);
    if (!job) notFound();

    const matchScore = job.matchScore ?? 92;

    return (
        <div className="mx-auto max-w-2xl space-y-6 px-4 py-6">
            <div className="flex items-center justify-between">
                <Link
                    href="/search"
                    className={iconButtonClass}
                    aria-label="Back"
                >
                    <IconArrowLeft className="h-4 w-4" />
                </Link>
                <div className="flex gap-2">
                    <button className={iconButtonClass} aria-label="Share">
                        <IconShare2 className="h-4 w-4" />
                    </button>
                    <button className={iconButtonClass} aria-label="Save">
                        <IconBookmark className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <div className="flex flex-col items-center gap-4 py-4">
                {job.companyLogo ? (
                    <div className="relative h-20 w-20 overflow-hidden rounded-lg border border-divider bg-surface-alt">
                        <Image
                            src={job.companyLogo}
                            alt={job.company}
                            fill
                            className="object-contain p-2"
                            unoptimized
                        />
                    </div>
                ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-lg border border-divider bg-surface-alt">
                        <IconBuilding className="h-8 w-8 text-text-secondary" />
                    </div>
                )}
                <Badge
                    variant="info"
                    className="px-3 py-1 text-small font-bold"
                >
                    {matchScore}% Match
                </Badge>
                <h1 className="text-center text-h3 font-bold text-text-primary">
                    {job.title}
                </h1>
                <div className="flex flex-wrap items-center justify-center gap-3 text-small text-text-secondary">
                    <div className="flex items-center gap-1">
                        <IconBuilding className="h-3.5 w-3.5" />
                        {job.company}
                    </div>
                    <div className="flex items-center gap-1">
                        <IconMapPin className="h-3.5 w-3.5" />
                        {job.location}
                    </div>
                    {(job.salaryMin || job.salaryMax) && (
                        <div className="flex items-center gap-1 font-semibold text-primary-500">
                            <IconCurrencyDollar className="h-3.5 w-3.5" />
                            {formatSalary(
                                job.salaryMin,
                                job.salaryMax,
                                job.currency,
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                    <Badge key={skill} variant="neutral">
                        {skill}
                    </Badge>
                ))}
            </div>

            <Card padding="lg">
                <h2 className="mb-3 font-semibold text-text-primary">
                    About Company
                </h2>
                <p className="text-small leading-relaxed text-text-secondary">
                    {job.company} is a leading technology company building
                    innovative solutions. Join a world-class team of engineers
                    and creators pushing the boundaries of what&apos;s possible.
                </p>
            </Card>

            <Card padding="lg">
                <h2 className="mb-3 font-semibold text-text-primary">
                    Responsibilities
                </h2>
                <p className="whitespace-pre-line text-small leading-relaxed text-text-secondary">
                    {job.description}
                </p>
            </Card>

            <Card padding="lg" className="space-y-3">
                <div className="flex items-center justify-between text-small">
                    <span className="text-text-secondary">Employment Type</span>
                    <Badge variant="neutral">{job.employmentType}</Badge>
                </div>
                <div className="flex items-center justify-between text-small">
                    <span className="text-text-secondary">Work Setup</span>
                    <Badge
                        variant={
                            job.workSetup === "Remote" ? "success" : "neutral"
                        }
                    >
                        {job.workSetup}
                    </Badge>
                </div>
                {job.experienceLevel && (
                    <div className="flex items-center justify-between text-small">
                        <span className="text-text-secondary">Experience</span>
                        <Badge variant="neutral">{job.experienceLevel}</Badge>
                    </div>
                )}
                <div className="flex items-center justify-between text-small">
                    <span className="text-text-secondary">Posted</span>
                    <span className="text-text-primary">
                        {formatPostedDate(job.postedDate)}
                    </span>
                </div>
            </Card>

            <div className="sticky bottom-20 pb-2 md:bottom-4">
                <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary-500 text-body font-semibold text-text-inverse shadow-sm transition-colors hover:bg-primary-600 focus-visible:shadow-focus focus-visible:outline-none"
                >
                    View Original Job
                    <IconExternalLink className="h-4 w-4" />
                </a>
            </div>
        </div>
    );
}
