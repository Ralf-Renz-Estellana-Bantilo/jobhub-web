"use client";

import { formatDistanceToNow } from "date-fns";
import {
    IconBell,
    IconEye,
    IconTrendingUp,
    IconBriefcase,
} from "@tabler/icons-react";
import { Badge } from "@/design-system/components";
import { EmptyState } from "@/components/jobs/EmptyState";
import { TopNav } from "@/components/layout/Navbar";

const MOCK_NOTIFICATIONS = [
    {
        id: "n1",
        type: "NEW_JOB",
        title: "New Jobs Found",
        message: "Senior AI Researcher at Synthetix Labs • Palo Alto, CA",
        data: {
            salary: "$180k – $240k",
            tags: ["Remote"],
            company: "Synthetix Labs",
        },
        read: false,
        createdAt: new Date(Date.now() - 2 * 60 * 1000),
    },
    {
        id: "n2",
        type: "APPLICATION_VIEWED",
        title: "Application Viewed",
        message:
            "Quantum Dynamics just viewed your application for Principal Frontend Engineer.",
        data: { reviewer: "Sarah Chen", role: "Talent Lead" },
        read: false,
        createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    },
    {
        id: "n3",
        type: "SALARY_UPDATE",
        title: "Salary Updates",
        message: "Salary increased for Cloud Architect at Nebula Cloud.",
        data: { oldSalary: "$145k", newSalary: "$165k" },
        read: false,
        createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
    },
    {
        id: "n4",
        type: "NEW_JOB",
        title: "New Jobs Found",
        message: "Product Designer (UX/UI) at DesignCo",
        data: {},
        read: true,
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    },
];

const TYPE_ICONS: Record<
    string,
    React.ComponentType<{ className?: string }>
> = {
    NEW_JOB: IconBriefcase,
    APPLICATION_VIEWED: IconEye,
    SALARY_UPDATE: IconTrendingUp,
};

const TYPE_COLORS: Record<string, string> = {
    NEW_JOB: "bg-primary-100 text-primary-700",
    APPLICATION_VIEWED: "bg-info-bg text-info",
    SALARY_UPDATE: "bg-warning-bg text-warning",
};

export default function AlertsPage() {
    const unread = MOCK_NOTIFICATIONS.filter((n) => !n.read).length;

    return (
        <>
            <TopNav title="Alerts" />
            <div className="mx-auto max-w-2xl space-y-5 px-4 py-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-h2 font-bold text-text-primary">
                        Alerts
                    </h1>
                    <div className="flex items-center gap-3">
                        {unread > 0 && (
                            <Badge variant="info">{unread} New Updates</Badge>
                        )}
                        <button className="text-caption text-primary-500 hover:underline">
                            Mark all as read
                        </button>
                    </div>
                </div>

                {MOCK_NOTIFICATIONS.length === 0 ? (
                    <EmptyState type="alerts" />
                ) : (
                    <div className="relative space-y-3">
                        <div
                            className="absolute bottom-4 left-9 top-4 w-px bg-divider"
                            aria-hidden
                        />
                        {MOCK_NOTIFICATIONS.map((notif) => {
                            const Icon = TYPE_ICONS[notif.type] ?? IconBell;
                            const colorClass =
                                TYPE_COLORS[notif.type] ??
                                "bg-surface-alt text-text-secondary";

                            return (
                                <div
                                    key={notif.id}
                                    className={`relative rounded-lg border border-divider bg-surface p-4 transition-all ${
                                        notif.read ? "opacity-70" : ""
                                    }`}
                                >
                                    {!notif.read && (
                                        <div className="absolute right-4 top-4 h-2 w-2 rounded-full bg-primary-500" />
                                    )}
                                    <div className="flex items-start gap-3">
                                        <div
                                            className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-4 ring-background ${colorClass}`}
                                        >
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <div className="flex items-start justify-between gap-2">
                                                <p className="text-caption font-semibold uppercase tracking-wider text-text-secondary">
                                                    {notif.title}
                                                </p>
                                                <span className="shrink-0 text-caption text-text-secondary">
                                                    {formatDistanceToNow(
                                                        notif.createdAt,
                                                        { addSuffix: true },
                                                    )}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-small font-medium leading-snug text-text-primary">
                                                {notif.message}
                                            </p>
                                            {notif.type === "NEW_JOB" &&
                                                notif.data.salary && (
                                                    <div className="mt-2 flex gap-2">
                                                        {notif.data.tags?.map(
                                                            (t: string) => (
                                                                <Badge
                                                                    key={t}
                                                                    variant="neutral"
                                                                >
                                                                    {t}
                                                                </Badge>
                                                            ),
                                                        )}
                                                        <Badge variant="info">
                                                            {notif.data.salary}
                                                        </Badge>
                                                    </div>
                                                )}
                                            {notif.type === "SALARY_UPDATE" &&
                                                notif.data.newSalary && (
                                                    <div className="mt-2 flex items-center gap-2 text-small">
                                                        <span className="text-text-secondary line-through">
                                                            {
                                                                notif.data
                                                                    .oldSalary
                                                            }
                                                        </span>
                                                        <span className="text-text-secondary">
                                                            →
                                                        </span>
                                                        <span className="font-bold text-primary-500">
                                                            {
                                                                notif.data
                                                                    .newSalary
                                                            }
                                                        </span>
                                                    </div>
                                                )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </>
    );
}
