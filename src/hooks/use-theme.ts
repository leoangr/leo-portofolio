"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark" | "system";

function getSystemTheme(): "light" | "dark" {
    if (typeof window === "undefined") return "light";
    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
}

function applyTheme(theme: Theme) {
    if (typeof window === "undefined") return;

    const resolved = theme === "system" ? getSystemTheme() : theme;
    document.documentElement.classList.toggle("dark", resolved === "dark");
}

export function useTheme() {
    const [theme, setThemeState] = useState<Theme>("system");
    const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">("light");
    const [mounted, setMounted] = useState(false);

    // Handle mount (biar aman dari SSR mismatch)
    useEffect(() => {
        setMounted(true);

        const saved = localStorage.getItem("theme") as Theme | null;
        if (saved) {
            setThemeState(saved);
        }
    }, []);

    useEffect(() => {
        if (!mounted) return;

        applyTheme(theme);
        localStorage.setItem("theme", theme);

        const resolved = theme === "system" ? getSystemTheme() : theme;
        setResolvedTheme(resolved);
    }, [theme, mounted]);

    // Listen perubahan system theme
    useEffect(() => {
        if (!mounted || theme !== "system") return;

        const mq = window.matchMedia("(prefers-color-scheme: dark)");

        const handler = () => {
            applyTheme("system");
            setResolvedTheme(getSystemTheme());
        };

        mq.addEventListener("change", handler);
        return () => mq.removeEventListener("change", handler);
    }, [theme, mounted]);

    const toggleTheme = () => {
        setThemeState((prev) => {
            const current = prev === "system" ? getSystemTheme() : prev;
            return current === "dark" ? "light" : "dark";
        });
    };

    return {
        theme,
        resolvedTheme,
        setTheme: setThemeState,
        toggleTheme,
        mounted,
    };
}