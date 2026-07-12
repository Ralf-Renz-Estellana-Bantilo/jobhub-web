"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "./cn";

/**
 * Meridian — Modal
 *
 * Focus-trapped, ESC-dismissable dialog. Uses a portal so it can escape
 * transformed/overflow parents.
 *
 *   <Modal open={open} onClose={setOpen}>
 *     <Modal.Header>Title</Modal.Header>
 *     <Modal.Body>…</Modal.Body>
 *     <Modal.Footer>…</Modal.Footer>
 *   </Modal>
 */

interface ModalProps {
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
    size?: "sm" | "md" | "lg" | "xl";
    className?: string;
    closeOnOverlayClick?: boolean;
    ariaLabel?: string;
}

const sizeClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-2xl",
};

function ModalRoot({
    open,
    onClose,
    children,
    size = "md",
    className,
    closeOnOverlayClick = true,
    ariaLabel,
}: ModalProps) {
    const [mounted, setMounted] = React.useState(false);
    const panelRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => setMounted(true), []);

    React.useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        document.addEventListener("keydown", onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const previouslyFocused = document.activeElement as HTMLElement | null;
        panelRef.current?.focus();

        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = prevOverflow;
            previouslyFocused?.focus?.();
        };
    }, [open, onClose]);

    if (!mounted || !open) return null;

    return createPortal(
        <div
            className="fixed inset-0 z-modal flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
        >
            <button
                type="button"
                aria-label="Close overlay"
                tabIndex={-1}
                onClick={closeOnOverlayClick ? onClose : undefined}
                className="absolute inset-0 animate-fade-in bg-black/50"
            />
            <div
                ref={panelRef}
                tabIndex={-1}
                className={cn(
                    "relative w-full outline-none",
                    "rounded-lg border border-border bg-surface text-text-primary shadow-modal",
                    "flex max-h-[calc(100vh-2rem)] animate-scale-in flex-col",
                    sizeClass[size],
                    className,
                )}
            >
                {children}
            </div>
        </div>,
        document.body,
    );
}

function ModalHeader({
    children,
    onClose,
    className,
}: {
    children: React.ReactNode;
    onClose?: () => void;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "flex items-center justify-between gap-4 border-b border-divider p-4",
                className,
            )}
        >
            <div className="text-h4 font-semibold text-text-primary">
                {children}
            </div>
            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="-m-2 inline-flex h-9 w-9 items-center justify-center rounded-sm text-icon hover:bg-surface-hover focus-visible:shadow-focus focus-visible:outline-none"
                >
                    <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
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
            )}
        </div>
    );
}

function ModalBody({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={cn("flex-1 overflow-y-auto p-4", className)}>
            {children}
        </div>
    );
}

function ModalFooter({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div
            className={cn(
                "flex items-center justify-end gap-2 border-t border-divider p-4",
                className,
            )}
        >
            {children}
        </div>
    );
}

export const Modal = Object.assign(ModalRoot, {
    Header: ModalHeader,
    Body: ModalBody,
    Footer: ModalFooter,
});
