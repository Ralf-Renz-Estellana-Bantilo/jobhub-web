"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    IconHome,
    IconSearch,
    IconBookmark,
    IconBell,
    IconUser,
    IconMenu2,
    IconBriefcase,
} from "@tabler/icons-react";
import { Avatar, cn } from "@/design-system/components";
import { useSession } from "next-auth/react";

const NAV_ITEMS = [
    { href: "/home", label: "Home", icon: IconHome },
    { href: "/search", label: "Search", icon: IconSearch },
    { href: "/saved", label: "Saved", icon: IconBookmark },
    { href: "/alerts", label: "Alerts", icon: IconBell },
    { href: "/profile", label: "Profile", icon: IconUser },
];

export function BottomNav() {
    const pathname = usePathname();

    return (
        <nav
            aria-label="Primary"
            className={cn(
                "fixed bottom-0 left-0 right-0 z-navbar md:hidden",
                "border-t border-divider bg-surface",
            )}
        >
            <ul className="safe-area-pb flex items-center justify-around px-2 py-1">
                {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                    const active = pathname.startsWith(href);
                    return (
                        <li key={href} className="flex-1">
                            <Link
                                href={href}
                                aria-current={active ? "page" : undefined}
                                aria-label={label}
                                className={cn(
                                    "flex h-14 flex-col items-center justify-center gap-0.5",
                                    "transition-colors duration-fast",
                                    active
                                        ? "text-primary-500"
                                        : "text-text-secondary hover:text-text-primary",
                                )}
                            >
                                <Icon
                                    className={cn(
                                        "h-5 w-5",
                                        active && "stroke-[2.5]",
                                    )}
                                />
                                <span className="text-caption font-medium">
                                    {label}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

export function TopNav({ title }: { title?: string }) {
    const router = useRouter();
    const { data: session } = useSession();
    const user = session?.user;

    return (
        <header
            className={cn(
                "sticky top-0 z-sticky",
                "border-b border-divider bg-surface",
            )}
        >
            <div className="flex h-14 items-center justify-between px-4">
                <div className="flex items-center gap-1">
                    {/* <button
						className='h-9 w-9 inline-flex items-center justify-center rounded-md text-icon hover:bg-surface-hover'
						aria-label='Menu'>
						<IconMenu2 className='h-5 w-5' />
					</button> */}
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md backdrop-blur-md">
                        <IconBriefcase className="h-6 w-6 stroke-primary-500" />
                    </div>
                    <Link
                        href="/home"
                        className="text-h4 font-bold text-primary-500"
                    >
                        {title ?? "JobHub AI"}
                    </Link>
                </div>
                <Avatar
                    src={user?.image ?? undefined}
                    name={user?.name ?? undefined}
                    size="md"
                    className="cursor-pointer"
                    onClick={() => {
                        router.push("/profile");
                    }}
                />
            </div>
        </header>
    );
}
