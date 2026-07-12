"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import {
    IconUser,
    IconBell,
    IconLink,
    IconLogout,
    IconChevronRight,
    IconBriefcase,
    IconBookmark,
    IconBolt,
    IconMoon,
    IconEdit,
} from "@tabler/icons-react";
import {
    Avatar,
    Badge,
    Button,
    Card,
    Switch,
} from "@/design-system/components";
import { useTheme } from "@/providers/ThemeProvider";

type SettingsItem = {
    icon: typeof IconUser;
    label: string;
    href?: string;
    toggle?: boolean;
};

const SETTINGS_ITEMS: SettingsItem[] = [
    {
        icon: IconUser,
        label: "Edit Preferences",
        href: "/settings/preferences",
    },
    { icon: IconMoon, label: "Appearance", toggle: true },
    {
        icon: IconBell,
        label: "Notification Settings",
        href: "/settings/notifications",
    },
    { icon: IconLink, label: "Connected Accounts", href: "/settings/accounts" },
];

export default function ProfilePage() {
    const { data: session } = useSession();
    const user = session?.user;
    const { theme, setTheme } = useTheme();
    const isDark = theme === "dark";

    return (
        <div className="mx-auto max-w-md space-y-6 px-4 py-6">
            {/* Header */}
            <div className="flex flex-col items-center gap-3 py-4">
                <div className="relative">
                    <Avatar
                        src={user?.image ?? undefined}
                        name={user?.name ?? undefined}
                        size="2xl"
                        className="border-2 border-primary-500"
                    />
                    <button
                        className="absolute -bottom-[-3px] -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary-500 text-text-inverse shadow-md transition-colors hover:bg-primary-600 focus-visible:shadow-focus focus-visible:outline-none"
                        aria-label="Edit avatar"
                    >
                        <span className="text-small">
                            <IconEdit className="h-4 w-4 stroke-white" />{" "}
                        </span>
                    </button>
                </div>
                <div className="text-center">
                    <h1 className="text-h3 font-bold text-text-primary">
                        {user?.name ?? "Anonymous User"}
                    </h1>
                    <p className="text-small text-text-secondary">
                        {user?.email ?? "Guest"}
                    </p>
                </div>
                <div className="flex gap-2">
                    <Badge variant="success">Open to Work</Badge>
                    <Badge variant="neutral">Senior Level</Badge>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
                {[
                    {
                        icon: IconBookmark,
                        label: "Saved Jobs",
                        value: 24,
                        color: "text-text-primary",
                    },
                    {
                        icon: IconBriefcase,
                        label: "Applications",
                        value: 12,
                        color: "text-primary-500",
                    },
                    {
                        icon: IconBolt,
                        label: "Alerts",
                        value: 5,
                        color: "text-warning",
                    },
                ].map(({ label, value, color }) => (
                    <Card
                        key={label}
                        padding="sm"
                        className="flex flex-col items-center"
                    >
                        <p className={`text-h4 font-bold ${color}`}>{value}</p>
                        <p className="mt-0.5 text-center text-caption text-text-secondary">
                            {label}
                        </p>
                    </Card>
                ))}
            </div>

            {/* Account settings */}
            <section>
                <p className="mb-2 text-caption font-semibold uppercase tracking-wider text-text-secondary">
                    Account Settings
                </p>
                <Card padding="none" className="divide-y divide-divider">
                    {SETTINGS_ITEMS.map(
                        ({ icon: Icon, label, href, toggle }) => {
                            const inner = (
                                <>
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-surface-alt text-icon">
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <span className="text-body font-medium text-text-primary">
                                            {label}
                                        </span>
                                    </div>
                                    {toggle ? (
                                        <Switch
                                            checked={isDark}
                                            onChange={(e) =>
                                                setTheme(
                                                    e.target.checked
                                                        ? "dark"
                                                        : "light",
                                                )
                                            }
                                            aria-label={`Dark mode ${isDark ? "on" : "off"}`}
                                        />
                                    ) : (
                                        <IconChevronRight className="h-4 w-4 text-icon" />
                                    )}
                                </>
                            );
                            const rowClass =
                                "flex w-full items-center justify-between p-4 text-body hover:bg-surface-hover focus-visible:outline-none focus-visible:bg-surface-hover transition-colors";
                            if (toggle) {
                                return (
                                    <div key={label} className={rowClass}>
                                        {inner}
                                    </div>
                                );
                            }
                            return href ? (
                                <Link
                                    key={label}
                                    href={href}
                                    className={rowClass}
                                >
                                    {inner}
                                </Link>
                            ) : (
                                <button key={label} className={rowClass}>
                                    {inner}
                                </button>
                            );
                        },
                    )}
                </Card>
            </section>

            <Button
                variant="outline"
                fullWidth
                onClick={() => signOut({ callbackUrl: "/login" })}
                leftIcon={<IconLogout className="h-4 w-4" />}
                className="border-danger/30 text-danger hover:bg-danger-bg"
            >
                Sign out
            </Button>
        </div>
    );
}
