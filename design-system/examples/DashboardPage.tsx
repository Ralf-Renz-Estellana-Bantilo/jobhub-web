"use client";

import * as React from "react";
import {
    Avatar,
    Badge,
    Button,
    Card,
    CardBody,
    CardHeader,
    CardTitle,
    Tabs,
} from "../components";

/**
 * Example — DashboardPage
 *
 * Demonstrates the standard app shell:
 *   ┌─ Sidebar ─┬─────────── Main ────────────┬─ Right rail ─┐
 *
 * All colors, spacing, and typography come from tokens. No hex codes here.
 */

const nav = [
    { label: "Home", icon: "🏠", active: true },
    { label: "Analytics", icon: "📊" },
    { label: "Projects", icon: "📁" },
    { label: "Team", icon: "👥" },
    { label: "Settings", icon: "⚙️" },
];

const stats = [
    { label: "Revenue", value: "$48,231", delta: "+12.4%", positive: true },
    { label: "Active users", value: "8,412", delta: "+3.1%", positive: true },
    { label: "Conversion", value: "3.7%", delta: "-0.4%", positive: false },
    { label: "Churn", value: "1.9%", delta: "-0.2%", positive: true },
];

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-background text-text-primary">
            <div className="grid min-h-screen grid-cols-[280px_1fr_320px] gap-0">
                {/* ── Sidebar ─────────────────────────────────────── */}
                <aside className="sticky top-0 h-screen border-r border-divider bg-surface p-4">
                    <div className="mb-6 px-2 text-h4 font-bold text-primary-500">
                        Meridian
                    </div>
                    <nav className="space-y-1">
                        {nav.map((n) => (
                            <a
                                key={n.label}
                                href="#"
                                className={`flex h-10 items-center gap-3 rounded-md px-3 text-small font-medium transition-colors ${
                                    n.active
                                        ? "bg-primary-100 text-primary-700"
                                        : "text-text-secondary hover:bg-surface-hover"
                                }`}
                            >
                                <span aria-hidden>{n.icon}</span>
                                {n.label}
                            </a>
                        ))}
                    </nav>
                </aside>

                {/* ── Main ────────────────────────────────────────── */}
                <main className="mx-auto w-full max-w-5xl p-8">
                    <header className="mb-6 flex items-center justify-between">
                        <div>
                            <h1 className="text-h2 font-bold">Dashboard</h1>
                            <p className="text-body text-text-secondary">
                                Last 30 days overview.
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline">Export</Button>
                            <Button>New report</Button>
                        </div>
                    </header>

                    <section className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                        {stats.map((s) => (
                            <Card key={s.label}>
                                <div className="text-caption uppercase tracking-wide text-text-secondary">
                                    {s.label}
                                </div>
                                <div className="mt-1 text-h3 font-bold">
                                    {s.value}
                                </div>
                                <Badge
                                    size="sm"
                                    variant={s.positive ? "success" : "danger"}
                                    className="mt-2"
                                >
                                    {s.delta}
                                </Badge>
                            </Card>
                        ))}
                    </section>

                    <Card padding="none">
                        <div className="border-b border-divider p-4">
                            <Tabs defaultValue="overview">
                                <Tabs.List>
                                    <Tabs.Trigger value="overview">
                                        Overview
                                    </Tabs.Trigger>
                                    <Tabs.Trigger value="traffic">
                                        Traffic
                                    </Tabs.Trigger>
                                    <Tabs.Trigger value="funnel">
                                        Funnel
                                    </Tabs.Trigger>
                                </Tabs.List>
                                <Tabs.Panel value="overview">
                                    <div className="flex h-64 items-center justify-center rounded-md bg-surface-alt text-text-secondary">
                                        Chart placeholder
                                    </div>
                                </Tabs.Panel>
                                <Tabs.Panel value="traffic">
                                    <div className="flex h-64 items-center justify-center rounded-md bg-surface-alt text-text-secondary">
                                        Traffic chart
                                    </div>
                                </Tabs.Panel>
                                <Tabs.Panel value="funnel">
                                    <div className="flex h-64 items-center justify-center rounded-md bg-surface-alt text-text-secondary">
                                        Funnel chart
                                    </div>
                                </Tabs.Panel>
                            </Tabs>
                        </div>
                    </Card>
                </main>

                {/* ── Right rail ──────────────────────────────────── */}
                <aside className="sticky top-0 h-screen border-l border-divider bg-surface p-4">
                    <Card
                        elevation="flat"
                        className="border-transparent bg-surface-alt"
                    >
                        <CardHeader>
                            <CardTitle>Team activity</CardTitle>
                        </CardHeader>
                        <CardBody className="space-y-3">
                            {["Ada", "Grace", "Alan", "Katherine"].map((n) => (
                                <div
                                    key={n}
                                    className="flex items-center gap-2"
                                >
                                    <Avatar
                                        name={n}
                                        size="sm"
                                        status="online"
                                    />
                                    <div className="text-small">
                                        <div className="font-medium">{n}</div>
                                        <div className="text-caption text-text-secondary">
                                            commented in Project Aurora
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </CardBody>
                    </Card>
                </aside>
            </div>
        </div>
    );
}
