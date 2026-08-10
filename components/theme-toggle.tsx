"use client";

import { IconBrightness, IconBrightnessOff } from "@tabler/icons-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { flushSync } from "react-dom";
import { useEffect, useRef, useState, type MouseEvent } from "react";

export function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { setTheme, theme } = useTheme();
  const transitionInFlight = useRef(false);

  useEffect(() => {
    if (theme !== "light" && theme !== "dark") setTheme("light");
    setMounted(true);
  }, [setTheme, theme]);

  if (!mounted) {
    return (
      <Button
        variant="outline"
        className="rounded-full shadow-none"
        size="icon"
        aria-label="Toggle theme"
      >
        <IconBrightness size={20} aria-hidden="true" />
      </Button>
    );
  }

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    if (transitionInFlight.current) return;

    const nextTheme = theme === "dark" ? "light" : "dark";
    if (
      typeof document.startViewTransition !== "function" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    const root = document.documentElement;
    const rect = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--theme-toggle-x", `${rect.left + rect.width / 2}px`);
    root.style.setProperty("--theme-toggle-y", `${rect.top + rect.height / 2}px`);
    transitionInFlight.current = true;
    setIsTransitioning(true);

    const cleanup = () => {
      if (!transitionInFlight.current) return;
      transitionInFlight.current = false;
      setIsTransitioning(false);
      root.style.removeProperty("--theme-toggle-x");
      root.style.removeProperty("--theme-toggle-y");
    };

    try {
      const transition = document.startViewTransition(() => {
        flushSync(() => setTheme(nextTheme));
      });
      void transition.finished.then(cleanup, cleanup);
    } catch {
      cleanup();
      setTheme(nextTheme);
    }
  };

  const isDark = theme === "dark";
  const themeLabel = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <Button
      variant="outline"
      className="rounded-full shadow-none cursor-pointer"
      size="icon"
      onClick={toggleTheme}
      aria-label={themeLabel}
      aria-disabled={isTransitioning}
    >
      {isDark ? (
        <IconBrightnessOff size={20} aria-hidden="true" />
      ) : (
        <IconBrightness size={20} aria-hidden="true" />
      )}
    </Button>
  );
}
