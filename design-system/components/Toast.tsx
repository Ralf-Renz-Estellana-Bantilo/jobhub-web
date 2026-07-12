"use client";

import * as React from "react";
import { cn } from "./cn";

/**
 * Meridian — Toast
 *
 * Minimal, dependency-free toast primitive with a provider + hook:
 *
 *   <ToastProvider>...</ToastProvider>
 *   const { push } = useToast();
 *   push({ title: "Saved", variant: "success" });
 *
 * For production, swap the internal store for `sonner` or `radix-ui/react-toast`
 * — the public API here is intentionally compatible.
 */

type Variant = "info" | "success" | "warning" | "danger";
type Placement =
    | "top-right"
    | "top-left"
    | "bottom-right"
    | "bottom-left"
    | "top"
    | "bottom";

export interface ToastItem {
    id: string;
    title?: React.ReactNode;
    description?: React.ReactNode;
    variant?: Variant;
    duration?: number;
    action?: { label: string; onClick: () => void };
}

interface ToastCtx {
    push: (t: Omit<ToastItem, "id">) => string;
    dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastCtx | null>(null);

export function useToast() {
    const ctx = React.useContext(ToastContext);
    if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
    return ctx;
}

const placementClasses: Record<Placement, string> = {
    "top-right": "top-4 right-4 items-end",
    "top-left": "top-4 left-4 items-start",
    "bottom-right": "bottom-4 right-4 items-end",
    "bottom-left": "bottom-4 left-4 items-start",
    top: "top-4 left-1/2 -translate-x-1/2 items-center",
    bottom: "bottom-4 left-1/2 -translate-x-1/2 items-center",
};

const variantClasses: Record<Variant, string> = {
    info: "border-info    bg-info-bg",
    success: "border-success bg-success-bg",
    warning: "border-warning bg-warning-bg",
    danger: "border-danger  bg-danger-bg",
};

export function ToastProvider({
    children,
    placement = "bottom-right",
    defaultDuration = 4000,
}: {
    children: React.ReactNode;
    placement?: Placement;
    defaultDuration?: number;
}) {
    const [toasts, setToasts] = React.useState<ToastItem[]>([]);

    const dismiss = React.useCallback((id: string) => {
        setToasts((t) => t.filter((x) => x.id !== id));
    }, []);

    const push = React.useCallback<ToastCtx["push"]>(
        (t) => {
            const id = Math.random().toString(36).slice(2);
            const item: ToastItem = {
                id,
                duration: defaultDuration,
                variant: "info",
                ...t,
            };
            setToasts((prev) => [...prev, item]);
            if (item.duration && item.duration > 0) {
                setTimeout(() => dismiss(id), item.duration);
            }
            return id;
        },
        [defaultDuration, dismiss],
    );

    const value = React.useMemo(() => ({ push, dismiss }), [push, dismiss]);

    return (
        <ToastContext.Provider value={value}>
            {children}
            <div
                role="region"
                aria-label="Notifications"
                className={cn(
                    "pointer-events-none fixed z-toast flex flex-col gap-2",
                    placementClasses[placement],
                )}
            >
                {toasts.map((t) => (
                    <div
                        key={t.id}
                        role={t.variant === "danger" ? "alert" : "status"}
                        className={cn(
                            "pointer-events-auto w-80 max-w-[calc(100vw-2rem)]",
                            "animate-slide-up rounded-md border p-3 shadow-lg",
                            variantClasses[t.variant ?? "info"],
                        )}
                    >
                        <div className="flex gap-3">
                            <div className="flex-1">
                                {t.title && (
                                    <div className="text-small font-semibold text-text-primary">
                                        {t.title}
                                    </div>
                                )}
                                {t.description && (
                                    <div className="mt-0.5 text-caption text-text-secondary">
                                        {t.description}
                                    </div>
                                )}
                            </div>
                            {t.action && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        t.action!.onClick();
                                        dismiss(t.id);
                                    }}
                                    className="text-small font-semibold text-primary-500 hover:underline"
                                >
                                    {t.action.label}
                                </button>
                            )}
                            <button
                                type="button"
                                aria-label="Dismiss"
                                onClick={() => dismiss(t.id)}
                                className="text-icon transition-colors hover:text-text-primary"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                >
                                    <path
                                        d="M6 6l12 12M18 6L6 18"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}
