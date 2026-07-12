"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Icon as TablerIcon } from "@tabler/icons-react";

interface StatsCardProps {
    label: string;
    value: string | number;
    icon?: TablerIcon;
    trend?: number;
    color?: "default" | "brand" | "warning" | "info";
    className?: string;
    delay?: number;
}

const COLOR_MAP = {
    default: "text-text-primary",
    brand: "text-primary-500",
    warning: "text-warning",
    info: "text-info",
};

export function StatsCard({
    label,
    value,
    icon: Icon,
    trend,
    color = "default",
    className,
    delay = 0,
}: StatsCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay }}
            className={cn(
                "rounded-lg border border-border bg-surface p-4 shadow-sm",
                className,
            )}
        >
            <div className="flex items-center justify-between">
                <p className="text-caption font-medium uppercase tracking-wider text-text-secondary">
                    {label}
                </p>
                {Icon && <Icon className={cn("h-4 w-4", COLOR_MAP[color])} />}
            </div>
            <p className={cn("mt-2 text-h3 font-bold", COLOR_MAP[color])}>
                {typeof value === "number" ? value.toLocaleString() : value}
            </p>
            {trend !== undefined && (
                <p
                    className={cn(
                        "mt-1 text-caption",
                        trend >= 0 ? "text-success" : "text-danger",
                    )}
                >
                    {trend >= 0 ? "↑" : "↓"} {Math.abs(trend)}% from yesterday
                </p>
            )}
        </motion.div>
    );
}
