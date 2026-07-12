import { NextRequest, NextResponse } from "next/server";
import { getJobById } from "@/services/aggregator";

export async function GET(
    _req: NextRequest,
    { params }: { params: { id: string } },
) {
    const job = await getJobById(params.id);
    if (!job) {
        return NextResponse.json({ error: "Job not found" }, { status: 404 });
    }
    return NextResponse.json({ data: job });
}
