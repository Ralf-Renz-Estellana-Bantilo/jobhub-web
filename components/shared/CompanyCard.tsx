"use client";

import Image from "next/image";
import { IconBuilding } from "@tabler/icons-react";
import { cn } from "@/lib/utils";

interface CompanyCardProps {
    name: string;
    logo?: string;
    jobCount?: number;
    onClick?: () => void;
    className?: string;
}

export function CompanyCard({
    name,
    logo,
    jobCount,
    onClick,
    className,
}: CompanyCardProps) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex flex-col items-center gap-2 rounded-2xl border border-border bg-card p-3 transition-all hover:border-brand/40 hover:bg-brand/5",
                className,
            )}
        >
            {logo ? (
                <div className="relative h-12 w-12 overflow-hidden rounded-xl border border-border bg-muted">
                    <Image
                        src={logo}
                        alt={name}
                        fill
                        className="object-contain p-1"
                        unoptimized
                    />
                </div>
            ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-muted">
                    <IconBuilding className="h-5 w-5 text-muted-foreground" />
                </div>
            )}
            <div className="text-center">
                <p className="max-w-[80px] truncate text-xs font-medium text-foreground">
                    {name}
                </p>
                {jobCount !== undefined && (
                    <p className="text-[10px] text-muted-foreground">
                        {jobCount} jobs
                    </p>
                )}
            </div>
        </button>
    );
}
