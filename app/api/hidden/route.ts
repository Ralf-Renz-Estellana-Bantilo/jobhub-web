import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const hidden = await prisma.hiddenJob.findMany({
        where: { userId: session.user.id },
    });
    return NextResponse.json({ data: hidden.map((h) => h.jobId) });
}

export async function POST(req: NextRequest) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { jobId } = await req.json();
    const hidden = await prisma.hiddenJob.upsert({
        where: { userId_jobId: { userId: session.user.id, jobId } },
        update: {},
        create: { userId: session.user.id, jobId },
    });
    return NextResponse.json({ data: hidden }, { status: 201 });
}
