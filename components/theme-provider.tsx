"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

const VALID_THEMES = ["light", "dark", "system"];

// next-themes applies whatever is stored as a class name, so an unknown value
// (e.g. "Default Theme", left by another app on the same origin) crashes it.
function removeInvalidStoredTheme() {
  if (typeof window === "undefined") return;
  try {
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme && !VALID_THEMES.includes(storedTheme)) {
      localStorage.removeItem("theme");
    }
  } catch {
    // Storage can be unavailable (e.g. blocked by browser settings)
  }
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  // Must run during render: the provider reads storage before any effect of ours
  React.useState(removeInvalidStoredTheme);

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
