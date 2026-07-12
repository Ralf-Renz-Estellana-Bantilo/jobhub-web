import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";
import meridian from "./design-system/tokens/tailwind.preset";

/**
 * JobHub Tailwind config.
 *
 * Extends the Meridian design system preset (design-system/tokens/tailwind.preset.ts)
 * so that the whole Meridian scale (primary-50…900, text-primary, surface, etc.)
 * is available everywhere. On top of that, we keep the shadcn-style aliases
 * (`background`, `card`, `primary`, `muted`, …) mapped to HSL variables in
 * globals.css — those HSL values point at the Meridian palette.
 */
const config: Config = {
    darkMode: ["class"],
    presets: [meridian],
    content: [
        "./pages/**/*.{ts,tsx}",
        "./components/**/*.{ts,tsx}",
        "./app/**/*.{ts,tsx}",
        "./features/**/*.{ts,tsx}",
        "./src/**/*.{ts,tsx}",
        "./design-system/**/*.{ts,tsx}",
    ],
    theme: {
        container: {
            center: true,
            padding: "2rem",
            screens: { "2xl": "1400px" },
        },
        extend: {
            colors: {
                /* shadcn-style aliases — resolved via HSL vars declared in globals.css. */
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                brand: {
                    DEFAULT: "#1877F2",
                    dark: "#166FE5",
                    light: "#3397FF",
                },
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
                "slide-in-right": {
                    from: { transform: "translateX(100%)" },
                    to: { transform: "translateX(0)" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
                "slide-in-right": "slide-in-right 0.3s ease-out",
            },
            backgroundImage: {
                "shimmer-gradient":
                    "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)",
            },
        },
    },
    plugins: [animate],
};

export default config;
