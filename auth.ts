import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";
import Resend from "next-auth/providers/resend";
import { prisma } from "@/lib/prisma";

export const { handlers, signIn, signOut, auth } = NextAuth({
    adapter: PrismaAdapter(prisma),
    providers: [
        Google({
            clientId: process.env.AUTH_GOOGLE_ID!,
            clientSecret: process.env.AUTH_GOOGLE_SECRET!,
        }),
        GitHub({
            clientId: process.env.AUTH_GITHUB_ID!,
            clientSecret: process.env.AUTH_GITHUB_SECRET!,
        }),
        Resend({
            apiKey: process.env.AUTH_RESEND_KEY,
            from: process.env.EMAIL_FROM ?? "noreply@jobhub.ai",
        }),
    ],
    session: { strategy: "database" },
    pages: {
        signIn: "/login",
        verifyRequest: "/login?verify=1",
        error: "/login?error=1",
    },
    callbacks: {
        session({ session, user }) {
            session.user.id = user.id;
            return session;
        },
    },
    events: {
        async createUser({ user }) {
            // Seed default preferences on first signup
            if (user.id) {
                await prisma.userPreferences.create({
                    data: {
                        userId: user.id,
                        jobTitles: [],
                        skills: [],
                        workSetups: ["Remote"],
                        employmentTypes: ["Full-Time"],
                        shiftSchedules: [],
                        countries: [],
                        cities: [],
                        experienceLevels: [],
                        industries: [],
                        excludedKeywords: [],
                        currency: "PHP",
                    },
                });
            }
        },
    },
});
