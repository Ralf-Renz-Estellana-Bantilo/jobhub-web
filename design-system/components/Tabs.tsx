"use client";

import * as React from "react";
import { cn } from "./cn";

/**
 * Meridian — Tabs
 *
 *   <Tabs defaultValue="a">
 *     <Tabs.List>
 *       <Tabs.Trigger value="a">A</Tabs.Trigger>
 *       <Tabs.Trigger value="b">B</Tabs.Trigger>
 *     </Tabs.List>
 *     <Tabs.Panel value="a">…</Tabs.Panel>
 *     <Tabs.Panel value="b">…</Tabs.Panel>
 *   </Tabs>
 */

interface TabsCtx {
    value: string;
    setValue: (v: string) => void;
    variant: "underline" | "pill";
}

const Ctx = React.createContext<TabsCtx | null>(null);
const useCtx = () => {
    const c = React.useContext(Ctx);
    if (!c) throw new Error("Tabs parts must be used inside <Tabs>");
    return c;
};

function TabsRoot({
    defaultValue,
    value: controlledValue,
    onValueChange,
    variant = "underline",
    className,
    children,
}: {
    defaultValue?: string;
    value?: string;
    onValueChange?: (v: string) => void;
    variant?: "underline" | "pill";
    className?: string;
    children: React.ReactNode;
}) {
    const [internal, setInternal] = React.useState(defaultValue ?? "");
    const value = controlledValue ?? internal;
    const setValue = (v: string) => {
        if (controlledValue === undefined) setInternal(v);
        onValueChange?.(v);
    };
    return (
        <Ctx.Provider value={{ value, setValue, variant }}>
            <div className={className}>{children}</div>
        </Ctx.Provider>
    );
}

function List({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    const { variant } = useCtx();
    return (
        <div
            role="tablist"
            className={cn(
                "flex items-center gap-1",
                variant === "underline" && "border-b border-divider",
                className,
            )}
        >
            {children}
        </div>
    );
}

function Trigger({
    value,
    children,
    disabled,
    className,
}: {
    value: string;
    children: React.ReactNode;
    disabled?: boolean;
    className?: string;
}) {
    const { value: active, setValue, variant } = useCtx();
    const isActive = value === active;

    const base =
        "inline-flex items-center gap-2 px-3 h-10 text-small font-medium transition-colors duration-fast ease-out focus-visible:outline-none focus-visible:shadow-focus disabled:opacity-50 disabled:pointer-events-none";

    const underline = isActive
        ? "text-primary-500 border-b-2 border-primary-500 -mb-px"
        : "text-text-secondary hover:text-text-primary border-b-2 border-transparent -mb-px";

    const pill = isActive
        ? "bg-primary-500 text-text-inverse rounded-md"
        : "text-text-secondary hover:bg-surface-hover rounded-md";

    return (
        <button
            role="tab"
            type="button"
            aria-selected={isActive}
            disabled={disabled}
            onClick={() => setValue(value)}
            className={cn(
                base,
                variant === "underline" ? underline : pill,
                className,
            )}
        >
            {children}
        </button>
    );
}

function Panel({
    value,
    children,
    className,
}: {
    value: string;
    children: React.ReactNode;
    className?: string;
}) {
    const { value: active } = useCtx();
    if (active !== value) return null;
    return (
        <div role="tabpanel" className={cn("py-4", className)}>
            {children}
        </div>
    );
}

export const Tabs = Object.assign(TabsRoot, { List, Trigger, Panel });
