import type { Config } from "tailwindcss";

/**
 * Meridian Design System — Tailwind preset.
 *
 * Consumers add this to their tailwind.config:
 *   import meridian from "./design-system/tokens/tailwind.preset";
 *   export default { presets: [meridian], content: [...] } satisfies Config;
 *
 * Colors are wired to CSS variables (RGB triplets) so `bg-primary-500/50`,
 * `text-text-primary/70`, etc. work out of the box.
 */

const withAlpha = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const preset = {
    content: [],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: {
                    50: withAlpha("--color-primary-50"),
                    100: withAlpha("--color-primary-100"),
                    200: withAlpha("--color-primary-200"),
                    300: withAlpha("--color-primary-300"),
                    400: withAlpha("--color-primary-400"),
                    500: withAlpha("--color-primary-500"),
                    600: withAlpha("--color-primary-600"),
                    700: withAlpha("--color-primary-700"),
                    800: withAlpha("--color-primary-800"),
                    900: withAlpha("--color-primary-900"),
                    DEFAULT: withAlpha("--color-primary-500"),
                },
                background: withAlpha("--color-background"),
                surface: withAlpha("--color-surface"),
                "surface-alt": withAlpha("--color-surface-alt"),
                "surface-hover": withAlpha("--color-surface-hover"),
                border: withAlpha("--color-border"),
                divider: withAlpha("--color-divider"),
                text: {
                    primary: withAlpha("--color-text-primary"),
                    secondary: withAlpha("--color-text-secondary"),
                    disabled: withAlpha("--color-text-disabled"),
                    inverse: withAlpha("--color-text-inverse"),
                },
                icon: {
                    DEFAULT: withAlpha("--color-icon"),
                    hover: withAlpha("--color-icon-hover"),
                },
                success: withAlpha("--color-success"),
                warning: withAlpha("--color-warning"),
                danger: withAlpha("--color-danger"),
                info: withAlpha("--color-info"),
                "success-bg": withAlpha("--color-success-bg"),
                "warning-bg": withAlpha("--color-warning-bg"),
                "danger-bg": withAlpha("--color-danger-bg"),
                "info-bg": withAlpha("--color-info-bg"),
            },
            fontFamily: {
                sans: ["var(--font-sans)"],
                mono: ["var(--font-mono)"],
            },
            fontSize: {
                display: ["var(--text-display)", { lineHeight: "1.2" }],
                h1: ["var(--text-h1)", { lineHeight: "1.25" }],
                h2: ["var(--text-h2)", { lineHeight: "1.3" }],
                h3: ["var(--text-h3)", { lineHeight: "1.35" }],
                h4: ["var(--text-h4)", { lineHeight: "1.4" }],
                "body-lg": ["var(--text-body-lg)", { lineHeight: "1.5" }],
                body: ["var(--text-body)", { lineHeight: "1.5" }],
                small: ["var(--text-small)", { lineHeight: "1.5" }],
                caption: ["var(--text-caption)", { lineHeight: "1.4" }],
            },
            fontWeight: {
                regular: "400",
                medium: "500",
                semibold: "600",
                bold: "700",
            },
            lineHeight: {
                tight: "1.4",
                normal: "1.5",
                relaxed: "1.6",
            },
            letterSpacing: {
                tight: "-0.01em",
                normal: "0",
                wide: "0.02em",
            },
            spacing: {
                1: "var(--space-1)",
                2: "var(--space-2)",
                3: "var(--space-3)",
                4: "var(--space-4)",
                5: "var(--space-5)",
                6: "var(--space-6)",
                8: "var(--space-8)",
                10: "var(--space-10)",
                12: "var(--space-12)",
                14: "var(--space-14)",
                16: "var(--space-16)",
                20: "var(--space-20)",
                24: "var(--space-24)",
                32: "var(--space-32)",
            },
            borderRadius: {
                xs: "var(--radius-xs)",
                sm: "var(--radius-sm)",
                md: "var(--radius-md)",
                lg: "var(--radius-lg)",
                xl: "var(--radius-xl)",
                "2xl": "var(--radius-2xl)",
                full: "var(--radius-full)",
            },
            boxShadow: {
                sm: "var(--shadow-sm)",
                md: "var(--shadow-md)",
                lg: "var(--shadow-lg)",
                modal: "var(--shadow-modal)",
                focus: "var(--shadow-focus)",
                none: "var(--shadow-none)",
            },
            transitionDuration: {
                fast: "var(--duration-fast)",
                normal: "var(--duration-normal)",
                slow: "var(--duration-slow)",
            },
            transitionTimingFunction: {
                "in-out": "var(--ease-in-out)",
                out: "var(--ease-out)",
                in: "var(--ease-in)",
                spring: "var(--ease-spring)",
            },
            zIndex: {
                base: "1",
                sticky: "20",
                navbar: "30",
                drawer: "40",
                modal: "50",
                popover: "60",
                toast: "70",
                tooltip: "80",
            },
            screens: {
                sm: "640px",
                md: "768px",
                lg: "1024px",
                xl: "1280px",
                "2xl": "1440px",
            },
            keyframes: {
                "fade-in": { from: { opacity: "0" }, to: { opacity: "1" } },
                "fade-out": { from: { opacity: "1" }, to: { opacity: "0" } },
                "slide-up": {
                    from: { opacity: "0", transform: "translateY(8px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
                "slide-down": {
                    from: { opacity: "0", transform: "translateY(-8px)" },
                    to: { opacity: "1", transform: "translateY(0)" },
                },
                "scale-in": {
                    from: { opacity: "0", transform: "scale(0.96)" },
                    to: { opacity: "1", transform: "scale(1)" },
                },
                shimmer: {
                    from: { backgroundPosition: "-200% 0" },
                    to: { backgroundPosition: "200% 0" },
                },
                spin: {
                    from: { transform: "rotate(0)" },
                    to: { transform: "rotate(360deg)" },
                },
            },
            animation: {
                "fade-in": "fade-in var(--duration-fast) var(--ease-out)",
                "fade-out": "fade-out var(--duration-fast) var(--ease-in)",
                "slide-up": "slide-up var(--duration-normal) var(--ease-out)",
                "slide-down":
                    "slide-down var(--duration-normal) var(--ease-out)",
                "scale-in":
                    "scale-in var(--duration-normal) var(--ease-spring)",
                shimmer: "shimmer 1.6s linear infinite",
                spin: "spin 0.9s linear infinite",
            },
        },
    },
} satisfies Partial<Config>;

export default preset;
