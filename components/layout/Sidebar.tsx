"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    IconHome,
    IconSearch,
    IconBookmark,
    IconBell,
    IconUser,
    IconChartBar,
    IconSettings,
    IconChevronLeft,
    IconBriefcase,
} from "@tabler/icons-react";
import { Button, cn } from "@/design-system/components";
import { useUIStore } from "@/store";

const NAV_ITEMS = [
    { href: "/home", label: "Home", icon: IconHome },
    { href: "/search", label: "Search", icon: IconSearch },
    { href: "/saved", label: "Saved Jobs", icon: IconBookmark },
    { href: "/alerts", label: "Alerts", icon: IconBell },
    { href: "/dashboard", label: "Dashboard", icon: IconChartBar },
];

const BOTTOM_ITEMS = [
    { href: "/profile", label: "Profile", icon: IconUser },
    { href: "/settings", label: "Settings", icon: IconSettings },
];

export function Sidebar() {
    const pathname = usePathname();
    const { sidebarOpen, toggleSidebar } = useUIStore();

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 z-navbar hidden h-full flex-col md:flex",
                "border-r border-divider bg-surface",
                "transition-[width] duration-normal ease-out",
                sidebarOpen ? "w-[280px]" : "w-[72px]",
            )}
        >
            {/* Logo */}
            <div className="flex h-14 items-center justify-between border-b border-divider px-3">
                {sidebarOpen && (
                    <Link
                        href="/home"
                        className="flex min-w-0 items-center gap-2"
                    >
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary-500">
                            <IconBriefcase className="h-4 w-4 text-text-inverse" />
                        </div>
                        <span className="truncate text-h4 font-bold text-text-primary">
                            JobHub AI
                        </span>
                    </Link>
                )}
                <Button
                    variant="ghost"
                    size="icon-sm"
                    onClick={toggleSidebar}
                    aria-label={
                        sidebarOpen ? "Collapse sidebar" : "Expand sidebar"
                    }
                    className={cn(!sidebarOpen && "mx-auto")}
                >
                    <IconChevronLeft
                        className={cn(
                            "h-4 w-4 transition-transform",
                            !sidebarOpen && "rotate-180",
                        )}
                    />
                </Button>
            </div>

            <nav className="flex-1 space-y-1 px-2 py-3">
                {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
                    <NavItem
                        key={href}
                        href={href}
                        label={label}
                        icon={<Icon className="h-5 w-5 shrink-0" />}
                        active={pathname.startsWith(href)}
                        collapsed={!sidebarOpen}
                    />
                ))}
            </nav>

            <div className="space-y-1 border-t border-divider px-2 py-3">
                {BOTTOM_ITEMS.map(({ href, label, icon: Icon }) => (
                    <NavItem
                        key={href}
                        href={href}
                        label={label}
                        icon={<Icon className="h-5 w-5 shrink-0" />}
                        active={pathname.startsWith(href)}
                        collapsed={!sidebarOpen}
                    />
                ))}
            </div>
        </aside>
    );
}

function NavItem({
    href,
    label,
    icon,
    active,
    collapsed,
}: {
    href: string;
    label: string;
    icon: React.ReactNode;
    active: boolean;
    collapsed: boolean;
}) {
    return (
        <Link
            href={href}
            aria-current={active ? "page" : undefined}
            title={collapsed ? label : undefined}
            className={cn(
                "flex h-10 items-center gap-3 rounded-md px-3 text-small font-medium",
                "transition-colors duration-fast ease-out",
                active
                    ? "bg-primary-100 text-primary-700"
                    : "text-text-secondary hover:bg-surface-hover hover:text-text-primary",
                collapsed && "justify-center px-0",
            )}
        >
            {icon}
            {!collapsed && <span className="truncate">{label}</span>}
        </Link>
    );
}
