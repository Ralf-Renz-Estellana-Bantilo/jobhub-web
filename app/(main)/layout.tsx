"use client";

import { Sidebar } from "@/components/layout/Sidebar";
import { BottomNav } from "@/components/layout/Navbar";
import { BookmarksHydrator } from "@/components/jobs/BookmarksHydrator";
import { cn } from "@/design-system/components";
import { useUIStore } from "@/store";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const sidebarOpen = useUIStore((s) => s.sidebarOpen);
    const navBarVisible = useUIStore((s) => s.navBarVisible);

    return (
        <div className="min-h-screen bg-background text-text-primary">
            <BookmarksHydrator />
            <Sidebar />
            <main
                className={cn(
                    "pb-20 transition-[margin] duration-normal ease-out md:pb-0",
                    sidebarOpen ? "md:ml-[280px]" : "md:ml-[72px]",
                )}
            >
                {children}
            </main>

            {navBarVisible && <BottomNav />}
        </div>
    );
}
