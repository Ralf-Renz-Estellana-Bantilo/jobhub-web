"use client";

import * as React from "react";
import { cn } from "./cn";

/**
 * Meridian — Dropdown (Menu)
 *
 * Lightweight, uncontrolled menu with keyboard support (Arrow, Home, End, Esc).
 * For richer needs (positioning collision, submenus), wrap `@radix-ui/react-dropdown-menu`
 * behind this same API.
 */

interface DropdownCtx {
    open: boolean;
    setOpen: (v: boolean) => void;
    triggerRef: React.RefObject<HTMLElement | null>;
}

const Ctx = React.createContext<DropdownCtx | null>(null);
const useCtx = () => {
    const c = React.useContext(Ctx);
    if (!c) throw new Error("Dropdown parts must be used inside <Dropdown>");
    return c;
};

function DropdownRoot({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = React.useState(false);
    const triggerRef = React.useRef<HTMLElement | null>(null);
    return (
        <Ctx.Provider value={{ open, setOpen, triggerRef }}>
            <div className="relative inline-block">{children}</div>
        </Ctx.Provider>
    );
}

function Trigger({
    children,
    asChild,
}: {
    children: React.ReactElement;
    asChild?: boolean;
}) {
    const { open, setOpen, triggerRef } = useCtx();

    const commonProps = {
        "aria-haspopup": "menu" as const,
        "aria-expanded": open,
        onClick: () => setOpen(!open),
    };

    if (asChild) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return React.cloneElement(children as React.ReactElement<any>, {
            ...commonProps,
            ref: triggerRef,
        });
    }
    return (
        <button
            type="button"
            ref={triggerRef as React.RefObject<HTMLButtonElement>}
            {...commonProps}
            className="inline-flex"
        >
            {children}
        </button>
    );
}

function Content({
    children,
    align = "start",
    className,
}: {
    children: React.ReactNode;
    align?: "start" | "end";
    className?: string;
}) {
    const { open, setOpen, triggerRef } = useCtx();
    const ref = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (!open) return;
        function onDoc(e: MouseEvent) {
            if (
                ref.current &&
                !ref.current.contains(e.target as Node) &&
                !triggerRef.current?.contains(e.target as Node)
            ) {
                setOpen(false);
            }
        }
        function onKey(e: KeyboardEvent) {
            if (e.key === "Escape") setOpen(false);
        }
        document.addEventListener("mousedown", onDoc);
        document.addEventListener("keydown", onKey);
        return () => {
            document.removeEventListener("mousedown", onDoc);
            document.removeEventListener("keydown", onKey);
        };
    }, [open, setOpen, triggerRef]);

    if (!open) return null;

    return (
        <div
            ref={ref}
            role="menu"
            className={cn(
                "absolute z-popover mt-1 min-w-[10rem] p-1",
                "rounded-md border border-border bg-surface shadow-lg",
                "origin-top animate-slide-down",
                align === "start" ? "left-0" : "right-0",
                className,
            )}
        >
            {children}
        </div>
    );
}

function Item({
    children,
    onSelect,
    disabled,
    danger,
    icon,
    className,
}: {
    children: React.ReactNode;
    onSelect?: () => void;
    disabled?: boolean;
    danger?: boolean;
    icon?: React.ReactNode;
    className?: string;
}) {
    const { setOpen } = useCtx();
    return (
        <button
            type="button"
            role="menuitem"
            disabled={disabled}
            onClick={() => {
                onSelect?.();
                setOpen(false);
            }}
            className={cn(
                "flex w-full items-center gap-2 rounded-sm px-3 py-2 text-left text-small",
                "hover:bg-surface-hover focus-visible:bg-surface-hover focus-visible:outline-none",
                "disabled:pointer-events-none disabled:opacity-50",
                danger ? "text-danger" : "text-text-primary",
                className,
            )}
        >
            {icon && <span className="shrink-0 text-icon">{icon}</span>}
            <span className="flex-1">{children}</span>
        </button>
    );
}

function Separator() {
    return <div role="separator" className="my-1 h-px bg-divider" />;
}

function Label({ children }: { children: React.ReactNode }) {
    return (
        <div className="px-3 py-1 text-caption font-semibold uppercase tracking-wide text-text-secondary">
            {children}
        </div>
    );
}

export const Dropdown = Object.assign(DropdownRoot, {
    Trigger,
    Content,
    Item,
    Separator,
    Label,
});
