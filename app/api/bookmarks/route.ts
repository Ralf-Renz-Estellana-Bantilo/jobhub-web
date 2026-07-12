import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { Job } from "@/types";

export const dynamic = "force-dynamic";

function toJob(row: {
    id: string;
    externalId: string;
    provider: string;
    title: string;
    company: string;
    companyLogo: string | null;
    location: string;
    country: string | null;
    city: string | null;
    salaryMin: number | null;
    salaryMax: number | null;
    currency: string | null;
    workSetup: string;
    employmentType: string;
    experienceLevel: string | null;
    shiftSchedule: string | null;
    description: string;
    skills: unknown;
    tags: unknown;
    url: string;
    postedDate: Date;
    expiresAt: Date | null;
    isActive: boolean;
}): Job {
    const asStringArray = (v: unknown): string[] =>
        Array.isArray(v)
            ? v.filter((x): x is string => typeof x === "string")
            : [];
    return {
        id: row.id,
        externalId: row.externalId,
        provider: row.provider as Job["provider"],
        title: row.title,
        company: row.company,
        companyLogo: row.companyLogo ?? undefined,
        location: row.location,
        country: row.country ?? undefined,
        city: row.city ?? undefined,
        salaryMin: row.salaryMin ?? undefined,
        salaryMax: row.salaryMax ?? undefined,
        currency: (row.currency as Job["currency"]) ?? undefined,
        workSetup: row.workSetup as Job["workSetup"],
        employmentType: row.employmentType as Job["employmentType"],
        experienceLevel:
            (row.experienceLevel as Job["experienceLevel"]) ?? undefined,
        shiftSchedule: (row.shiftSchedule as Job["shiftSchedule"]) ?? undefined,
        description: row.description,
        skills: asStringArray(row.skills),
        tags: asStringArray(row.tags),
        url: row.url,
        postedDate: row.postedDate,
        expiresAt: row.expiresAt ?? undefined,
        isActive: row.isActive,
    };
}

export async function GET() {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const bookmarks = await prisma.bookmark.findMany({
        where: { userId: session.user.id },
        orderBy: { createdAt: "desc" },
        include: { job: true },
    });
    return NextResponse.json({
        data: bookmarks.map((b) => ({
            id: b.id,
            jobId: b.jobId,
            createdAt: b.createdAt,
            job: toJob(b.job),
        })),
    });
}

export async function POST(req: NextRequest) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await req.json()) as { job?: Partial<Job> };
    const job = body.job;
    if (
        !job ||
        !job.externalId ||
        !job.provider ||
        !job.title ||
        !job.company
    ) {
        return NextResponse.json(
            { error: "Complete job payload required" },
            { status: 400 },
        );
    }

    const jobRecord = await prisma.job.upsert({
        where: {
            externalId_provider: {
                externalId: job.externalId,
                provider: job.provider,
            },
        },
        update: {},
        create: {
            externalId: job.externalId,
            provider: job.provider,
            title: job.title,
            company: job.company,
            companyLogo: job.companyLogo ?? null,
            location: job.location ?? "",
            country: job.country ?? null,
            city: job.city ?? null,
            salaryMin: job.salaryMin ?? null,
            salaryMax: job.salaryMax ?? null,
            currency: job.currency ?? null,
            workSetup: job.workSetup ?? "Remote",
            employmentType: job.employmentType ?? "Full-Time",
            experienceLevel: job.experienceLevel ?? null,
            shiftSchedule: job.shiftSchedule ?? null,
            description: job.description ?? "",
            skills: job.skills ?? [],
            tags: job.tags ?? [],
            url: job.url ?? "",
            postedDate: job.postedDate ? new Date(job.postedDate) : new Date(),
            expiresAt: job.expiresAt ? new Date(job.expiresAt) : null,
            isActive: job.isActive ?? true,
        },
    });

    const bookmark = await prisma.bookmark.upsert({
        where: {
            userId_jobId: { userId: session.user.id, jobId: jobRecord.id },
        },
        update: {},
        create: { userId: session.user.id, jobId: jobRecord.id },
    });

    return NextResponse.json(
        { data: { ...bookmark, jobId: jobRecord.id } },
        { status: 201 },
    );
}

export async function DELETE(req: NextRequest) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(req.url);
    const externalId = url.searchParams.get("externalId");
    const provider = url.searchParams.get("provider");
    const jobId = url.searchParams.get("jobId");

    let targetJobId = jobId ?? undefined;
    if (!targetJobId && externalId && provider) {
        const job = await prisma.job.findUnique({
            where: { externalId_provider: { externalId, provider } },
            select: { id: true },
        });
        targetJobId = job?.id;
    }

    if (!targetJobId) {
        return NextResponse.json(
            { error: "jobId or (externalId, provider) required" },
            { status: 400 },
        );
    }

    await prisma.bookmark
        .delete({
            where: {
                userId_jobId: { userId: session.user.id, jobId: targetJobId },
            },
        })
        .catch(() => null);

    return NextResponse.json({ data: { jobId: targetJobId } });
}
