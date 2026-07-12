import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { TopNav } from "@/components/layout/Navbar";
import { SavedJobsList } from "./SavedJobsList";
import type {
    Currency,
    EmploymentType,
    ExperienceLevel,
    Job,
    JobProvider,
    ShiftSchedule,
    WorkSetup,
} from "@/types";

export const metadata: Metadata = {
    title: "Saved Jobs",
    description: "Your saved job opportunities",
};

const asStringArray = (v: unknown): string[] =>
    Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

export default async function SavedPage() {
    const session = await auth();
    if (!session?.user?.id) redirect("/login");

    const rows = await prisma.bookmark.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
        include: { job: true },
    });

    const jobs: Job[] = rows.map((r) => ({
        id: r.job.id,
        externalId: r.job.externalId,
        provider: r.job.provider as JobProvider,
        title: r.job.title,
        company: r.job.company,
        companyLogo: r.job.companyLogo ?? undefined,
        location: r.job.location,
        country: r.job.country ?? undefined,
        city: r.job.city ?? undefined,
        salaryMin: r.job.salaryMin ?? undefined,
        salaryMax: r.job.salaryMax ?? undefined,
        currency: (r.job.currency as Currency | null) ?? undefined,
        workSetup: r.job.workSetup as WorkSetup,
        employmentType: r.job.employmentType as EmploymentType,
        experienceLevel:
            (r.job.experienceLevel as ExperienceLevel | null) ?? undefined,
        shiftSchedule:
            (r.job.shiftSchedule as ShiftSchedule | null) ?? undefined,
        description: r.job.description,
        skills: asStringArray(r.job.skills),
        tags: asStringArray(r.job.tags),
        url: r.job.url,
        postedDate: r.job.postedDate,
        expiresAt: r.job.expiresAt ?? undefined,
        isActive: r.job.isActive,
    }));

    return (
        <>
            <TopNav title="Saved" />
            <div className="mx-auto max-w-2xl space-y-5 px-4 py-6">
                <div>
                    <h1 className="text-h2 font-bold text-text-primary">
                        Saved Jobs
                    </h1>
                    <p className="mt-1 text-small text-text-secondary">
                        Keep track of opportunities you&apos;re interested in.
                    </p>
                </div>

                <SavedJobsList jobs={jobs} />
            </div>
        </>
    );
}
