"use client";

import { IconBriefcase, IconWifi, IconBolt } from "@tabler/icons-react";
import { StatsCard } from "@/components/dashboard/StatsCard";

interface HomeStatsGridProps {
    jobsToday: number;
    remoteJobs: number;
    newMatches: number;
}

export function HomeStatsGrid({
    jobsToday,
    remoteJobs,
    newMatches,
}: HomeStatsGridProps) {
    return (
        <div className="grid grid-cols-3 gap-3">
            <StatsCard
                label="Jobs Today"
                value={jobsToday}
                icon={IconBriefcase}
                color="brand"
                delay={0}
            />
            <StatsCard
                label="Remote"
                value={remoteJobs}
                icon={IconWifi}
                color="warning"
                delay={0.05}
            />
            <StatsCard
                label="Matches"
                value={newMatches}
                icon={IconBolt}
                color="info"
                delay={0.1}
            />
        </div>
    );
}
