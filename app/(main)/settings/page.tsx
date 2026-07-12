"use client";

import type { Icon as TablerIcon } from "@tabler/icons-react";
import {
    IconMoon,
    IconWorld,
    IconBell,
    IconLink,
    IconShield,
    IconTrash,
    IconChevronRight,
} from "@tabler/icons-react";
import { Card, Switch } from "@/design-system/components";
import { useTheme } from "@/providers/ThemeProvider";

type SettingItem = {
    icon: TablerIcon;
    label: string;
    key?: string;
    value?: string;
    href?: string;
    toggle?: boolean;
    defaultOn?: boolean;
};

const SETTINGS_GROUPS: { title: string; items: SettingItem[] }[] = [
    {
        title: "Appearance",
        items: [
            { icon: IconMoon, label: "Dark Mode", key: "theme" },
            { icon: IconWorld, label: "Language", value: "English" },
            { icon: IconWorld, label: "Currency", value: "PHP" },
        ],
    },
    {
        title: "Notifications",
        items: [
            {
                icon: IconBell,
                label: "Notification Settings",
                href: "/settings/notifications",
            },
            {
                icon: IconBell,
                label: "Daily Digest",
                toggle: true,
                defaultOn: true,
            },
            {
                icon: IconBell,
                label: "Instant Alerts",
                toggle: true,
                defaultOn: false,
            },
        ],
    },
    {
        title: "Account",
        items: [
            { icon: IconLink, label: "Connected Accounts" },
            { icon: IconShield, label: "Privacy Settings" },
        ],
    },
];

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();

    return (
        <div className="mx-auto max-w-md space-y-6 px-4 py-6">
            <h1 className="text-h2 font-bold text-text-primary">Settings</h1>

            {SETTINGS_GROUPS.map((group) => (
                <section key={group.title}>
                    <p className="mb-2 text-caption font-semibold uppercase tracking-wider text-text-secondary">
                        {group.title}
                    </p>
                    <Card padding="none" className="divide-y divide-divider">
                        {group.items.map((item) => {
                            const Icon = item.icon;
                            const isTheme = item.key === "theme";
                            return (
                                <div
                                    key={item.label}
                                    className="flex items-center justify-between p-4"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-surface-alt text-icon">
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <span className="text-body font-medium text-text-primary">
                                            {item.label}
                                        </span>
                                    </div>
                                    {item.value ? (
                                        <span className="text-small text-text-secondary">
                                            {item.value}
                                        </span>
                                    ) : item.toggle ? (
                                        <Switch
                                            defaultChecked={item.defaultOn}
                                            aria-label={item.label}
                                        />
                                    ) : isTheme ? (
                                        <Switch
                                            checked={theme === "dark"}
                                            onChange={() =>
                                                setTheme(
                                                    theme === "dark"
                                                        ? "light"
                                                        : "dark",
                                                )
                                            }
                                            aria-label="Dark mode"
                                        />
                                    ) : (
                                        <IconChevronRight className="h-4 w-4 text-icon" />
                                    )}
                                </div>
                            );
                        })}
                    </Card>
                </section>
            ))}

            <section>
                <p className="mb-2 text-caption font-semibold uppercase tracking-wider text-danger">
                    Danger Zone
                </p>
                <button className="flex w-full items-center gap-3 rounded-lg border border-danger/20 bg-danger-bg p-4 text-body font-medium text-danger transition-colors hover:bg-danger-bg/60 focus-visible:shadow-focus focus-visible:outline-none">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md bg-danger/10">
                        <IconTrash className="h-4 w-4" />
                    </div>
                    Delete Account
                </button>
            </section>
        </div>
    );
}
