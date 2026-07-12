import { PrismaClient } from "@prisma/client";
import { MOCK_JOBS } from "../lib/mock-data";

const prisma = new PrismaClient();

async function main() {
    console.log("🌱 Seeding database...");

    // Seed jobs
    for (const job of MOCK_JOBS) {
        await prisma.job.upsert({
            where: {
                externalId_provider: {
                    externalId: job.externalId,
                    provider: job.provider,
                },
            },
            update: {
                title: job.title,
                salaryMin: job.salaryMin,
                salaryMax: job.salaryMax,
                isActive: job.isActive,
            },
            create: {
                id: job.id,
                externalId: job.externalId,
                provider: job.provider,
                title: job.title,
                company: job.company,
                companyLogo: job.companyLogo,
                location: job.location,
                country: job.country,
                city: job.city,
                salaryMin: job.salaryMin,
                salaryMax: job.salaryMax,
                currency: job.currency,
                workSetup: job.workSetup,
                employmentType: job.employmentType,
                experienceLevel: job.experienceLevel,
                shiftSchedule: job.shiftSchedule,
                description: job.description,
                skills: job.skills,
                tags: job.tags,
                url: job.url,
                postedDate: job.postedDate,
                isActive: job.isActive,
            },
        });
    }
    console.log(`✅ Seeded ${MOCK_JOBS.length} jobs`);

    // Seed a demo user
    const demoUser = await prisma.user.upsert({
        where: { email: "demo@jobhub.ai" },
        update: {},
        create: {
            email: "demo@jobhub.ai",
            name: "Jordan Alexander",
            image: "https://i.pravatar.cc/150?img=11",
            emailVerified: new Date(),
        },
    });
    console.log(`✅ Seeded demo user: ${demoUser.email}`);

    // Seed preferences for demo user
    await prisma.userPreferences.upsert({
        where: { userId: demoUser.id },
        update: {},
        create: {
            userId: demoUser.id,
            jobTitles: [
                "Product Designer",
                "UX Engineer",
                "Frontend Developer",
            ],
            skills: [
                "Figma",
                "React",
                "TypeScript",
                "Tailwind",
                "Three.js",
                "SwiftUI",
            ],
            salaryMin: 140000,
            salaryMax: 200000,
            currency: "USD",
            workSetups: ["Remote"],
            employmentTypes: ["Full-Time"],
            shiftSchedules: [],
            countries: ["US"],
            cities: [],
            experienceLevels: ["Senior"],
            industries: [],
            excludedKeywords: ["PHP", "Call Center", "Sales", "Support"],
        },
    });
    console.log("✅ Seeded user preferences");

    console.log("\n🎉 Database seeded successfully!");
    console.log("\nDemo credentials:");
    console.log("  Email: demo@jobhub.ai");
    console.log("  (Magic link auth — check your email)");
}

main()
    .catch((e) => {
        console.error("❌ Seed failed:", e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
