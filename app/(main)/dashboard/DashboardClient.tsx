"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    LineChart,
    Line,
    CartesianGrid,
} from "recharts";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { CompanyCard } from "@/components/shared/CompanyCard";
import { MOCK_STATS, MOCK_COMPANIES } from "@/lib/mock-data";
import {
    IconBriefcase,
    IconWifi,
    IconCurrencyDollar,
    IconBolt,
    IconTrendingUp,
} from "@tabler/icons-react";

const PIE_COLORS = ["#00D4AA", "#3B82F6", "#F59E0B", "#EF4444"];

const SALARY_TREND = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return {
        date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        avg: 140 + Math.floor(Math.random() * 40),
    };
});

const WORK_SETUP_DATA = [
    { name: "Remote", value: 48 },
    { name: "Hybrid", value: 31 },
    { name: "Onsite", value: 45 },
];

const PROVIDER_DATA = [
    { provider: "Indeed", jobs: 52 },
    { provider: "LinkedIn", jobs: 44 },
    { provider: "JobStreet", jobs: 28 },
];

const TOP_SKILLS = [
    { skill: "TypeScript", count: 89 },
    { skill: "React", count: 76 },
    { skill: "Python", count: 64 },
    { skill: "Node.js", count: 58 },
    { skill: "AWS", count: 47 },
];

export function DashboardClient() {
    return (
        <div className="mx-auto max-w-4xl space-y-8 px-4 py-6">
            <div>
                <h1 className="text-h2 font-bold text-text-primary">
                    Dashboard
                </h1>
                <p className="mt-1 text-small text-text-secondary">
                    Your job search analytics at a glance.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                <StatsCard
                    label="Jobs Today"
                    value={MOCK_STATS.jobsToday}
                    icon={IconBriefcase}
                    color="brand"
                    delay={0}
                />
                <StatsCard
                    label="Remote"
                    value={MOCK_STATS.remoteJobs}
                    icon={IconWifi}
                    color="warning"
                    delay={0.05}
                />
                <StatsCard
                    label="Avg Salary"
                    value="$165k"
                    icon={IconCurrencyDollar}
                    color="info"
                    delay={0.1}
                />
                <StatsCard
                    label="New Matches"
                    value={MOCK_STATS.newMatches}
                    icon={IconBolt}
                    color="brand"
                    delay={0.15}
                />
            </div>

            {/* Salary trend */}
            <div className="rounded-lg border border-divider bg-surface p-5">
                <h2 className="mb-4 flex items-center gap-2 font-semibold">
                    <IconTrendingUp className="h-4 w-4 text-primary-500" />
                    Average Salary Trend (7d)
                </h2>
                <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={SALARY_TREND}>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                stroke="hsl(var(--border))"
                            />
                            <XAxis
                                dataKey="date"
                                tick={{
                                    fontSize: 11,
                                    fill: "hsl(var(--muted-foreground))",
                                }}
                            />
                            <YAxis
                                tick={{
                                    fontSize: 11,
                                    fill: "hsl(var(--muted-foreground))",
                                }}
                                unit="k"
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "hsl(var(--card))",
                                    border: "1px solid hsl(var(--border))",
                                    borderRadius: "12px",
                                }}
                                formatter={(v: number) => [
                                    `$${v}k`,
                                    "Avg Salary",
                                ]}
                            />
                            <Line
                                type="monotone"
                                dataKey="avg"
                                stroke="#00D4AA"
                                strokeWidth={2}
                                dot={{ fill: "#00D4AA" }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {/* Jobs by provider */}
                <div className="rounded-lg border border-divider bg-surface p-5">
                    <h2 className="mb-4 font-semibold">Jobs by Platform</h2>
                    <div className="h-40">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={PROVIDER_DATA}>
                                <XAxis
                                    dataKey="provider"
                                    tick={{
                                        fontSize: 11,
                                        fill: "hsl(var(--muted-foreground))",
                                    }}
                                />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "hsl(var(--card))",
                                        border: "1px solid hsl(var(--border))",
                                        borderRadius: "12px",
                                    }}
                                />
                                <Bar
                                    dataKey="jobs"
                                    fill="#00D4AA"
                                    radius={[6, 6, 0, 0]}
                                />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Work setup donut */}
                <div className="rounded-lg border border-divider bg-surface p-5">
                    <h2 className="mb-4 font-semibold">
                        Remote vs Hybrid vs Onsite
                    </h2>
                    <div className="flex h-40 items-center">
                        <ResponsiveContainer width="50%" height="100%">
                            <PieChart>
                                <Pie
                                    data={WORK_SETUP_DATA}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={35}
                                    outerRadius={60}
                                    dataKey="value"
                                >
                                    {WORK_SETUP_DATA.map((_, i) => (
                                        <Cell key={i} fill={PIE_COLORS[i]} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="ml-2 flex flex-col gap-2">
                            {WORK_SETUP_DATA.map(({ name, value }, i) => (
                                <div
                                    key={name}
                                    className="flex items-center gap-2 text-xs"
                                >
                                    <div
                                        className="h-2.5 w-2.5 rounded-full"
                                        style={{
                                            backgroundColor: PIE_COLORS[i],
                                        }}
                                    />
                                    <span className="text-text-secondary">
                                        {name}
                                    </span>
                                    <span className="font-semibold">
                                        {value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Top skills */}
            <div className="rounded-lg border border-divider bg-surface p-5">
                <h2 className="mb-4 font-semibold">Most Requested Skills</h2>
                <div className="space-y-3">
                    {TOP_SKILLS.map(({ skill, count }) => (
                        <div key={skill} className="flex items-center gap-3">
                            <span className="w-24 truncate text-sm font-medium">
                                {skill}
                            </span>
                            <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-alt">
                                <div
                                    className="h-full rounded-full bg-primary-500 transition-all"
                                    style={{ width: `${(count / 89) * 100}%` }}
                                />
                            </div>
                            <span className="w-8 text-right text-caption text-text-secondary">
                                {count}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top companies */}
            <div>
                <h2 className="mb-4 font-semibold">Top Hiring Companies</h2>
                <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
                    {MOCK_COMPANIES.map((c) => (
                        <CompanyCard
                            key={c.name}
                            name={c.name}
                            logo={c.logo}
                            jobCount={c.jobCount}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
