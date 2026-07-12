"use client";

import * as React from "react";

type Theme = "dark" | "light" | "system";

interface ThemeContextValue {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const ThemeContext = React.createContext<ThemeContextValue>({
    theme: "dark",
    setTheme: () => {},
});

export function ThemeProvider({
    children,
    defaultTheme = "dark",
    storageKey = "theme",
}: {
    children: React.ReactNode;
    defaultTheme?: Theme;
    storageKey?: string;
}) {
    const [theme, setThemeState] = React.useState<Theme>(defaultTheme);

    React.useEffect(() => {
        const stored = localStorage.getItem(storageKey) as Theme | null;
        if (stored) setThemeState(stored);
    }, [storageKey]);

    React.useEffect(() => {
        const root = document.documentElement;
        const resolved =
            theme === "system"
                ? window.matchMedia("(prefers-color-scheme: dark)").matches
                    ? "dark"
                    : "light"
                : theme;
        root.classList.remove("light", "dark");
        root.classList.add(resolved);
    }, [theme]);

    const setTheme = (t: Theme) => {
        localStorage.setItem(storageKey, t);
        setThemeState(t);
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => React.useContext(ThemeContext);
