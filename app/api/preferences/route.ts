import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { PreferencesSchema } from "@/lib/validations";

export async function GET() {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const prefs = await prisma.userPreferences.findUnique({
        where: { userId: session.user.id },
    });
    return NextResponse.json({ data: prefs });
}

export async function POST(req: NextRequest) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = await req.json();
    const data = PreferencesSchema.parse(body);
    const prefs = await prisma.userPreferences.upsert({
        where: { userId: session.user.id },
        update: data,
        create: { ...data, userId: session.user.id },
    });
    return NextResponse.json({ data: prefs });
}

export async function PATCH(req: NextRequest) {
    const session = await auth();
    if (!session?.user?.id) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const body = await req.json();
    const data = PreferencesSchema.partial().parse(body);
    const prefs = await prisma.userPreferences.update({
        where: { userId: session.user.id },
        data,
    });
    return NextResponse.json({ data: prefs });
}
