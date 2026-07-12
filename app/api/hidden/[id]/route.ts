import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
    _req: NextRequest,
    { params }: { params: { id: string } },
) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    await prisma.hiddenJob.deleteMany({
        where: { userId: session.user.id, jobId: params.id },
    });
    return NextResponse.json({ success: true });
}
