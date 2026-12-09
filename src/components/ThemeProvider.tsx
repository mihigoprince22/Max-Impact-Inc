"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { useStorefront } from "@/store/useStorefront";
import { ThemeMode } from "@/types/store";

export const THEME_STORAGE_KEY = "max-impact-theme";

export function resolveTimeDefaultTheme(): ThemeMode {
  if (typeof window === "undefined") return "light";
  const hour = new Date().getHours();
  return hour >= 6 && hour < 18 ? "light" : "dark";
}

export function applyDomTheme(resolved: ThemeMode, override: ThemeMode | null) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = resolved;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", override ?? resolved);
  }
}

export function toggleSiteTheme() {
  const state = useStorefront.getState();
  const next: ThemeMode = state.theme === "light" ? "dark" : "light";
  const naturalDefault = resolveTimeDefaultTheme();
  const nextOverride: ThemeMode | null = next === naturalDefault ? null : next;

  try {
    if (nextOverride === null) {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, nextOverride);
    }
  } catch {
    // Ignore storage block; still apply visual theme
  }

  applyDomTheme(next, nextOverride);
  state.setThemeState(next, nextOverride);
}

export function resetToAutoScheduleTheme() {
  const natural = resolveTimeDefaultTheme();
  try {
    localStorage.removeItem(THEME_STORAGE_KEY);
  } catch {
    // Ignore storage block
  }
  applyDomTheme(natural, null);
  useStorefront.getState().setThemeState(natural, null);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const setThemeState = useStorefront((s) => s.setThemeState);
  const toastMessage = useStorefront((s) => s.toastMessage);

  useEffect(() => {
    const syncFromStorage = () => {
      let stored: ThemeMode | null = null;
      const urlTheme = new URLSearchParams(window.location.search).get("theme");
      if (urlTheme === "light" || urlTheme === "dark") {
        stored = urlTheme;
      } else {
        try {
          const raw = localStorage.getItem(THEME_STORAGE_KEY);
          if (raw === "light" || raw === "dark") {
            stored = raw;
          }
        } catch {
          stored = null;
        }
      }
      const resolved = stored ?? resolveTimeDefaultTheme();
      applyDomTheme(resolved, stored);
      setThemeState(resolved, stored);
    };

    syncFromStorage();

    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY) {
        syncFromStorage();
      }
    };

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = () => {
      // Never delete a stored override when OS/time changes; only update when following auto schedule
      let stored: ThemeMode | null = null;
      try {
        const raw = localStorage.getItem(THEME_STORAGE_KEY);
        if (raw === "light" || raw === "dark") stored = raw;
      } catch {
        stored = null;
      }
      if (!stored) {
        const resolved = resolveTimeDefaultTheme();
        applyDomTheme(resolved, null);
        setThemeState(resolved, null);
      }
    };

    window.addEventListener("storage", onStorage);
    mql.addEventListener("change", onSystemChange);
    return () => {
      window.removeEventListener("storage", onStorage);
      mql.removeEventListener("change", onSystemChange);
    };
  }, [setThemeState]);

  return (
    <>
      {children}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 border border-[var(--border-hairline)] bg-[var(--cta-bg)] px-4 py-3 text-xs font-medium tracking-wide text-[var(--cta-text)] shadow-2xl"
          >
            <Check className="h-3.5 w-3.5 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
