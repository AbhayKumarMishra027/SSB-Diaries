"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark" | "system";
const key = "ssb-preview-theme";
const event = "ssb-preview-theme-change";
let fallback: Theme = "system";

function read(): Theme {
  try {
    const theme = localStorage.getItem(key);
    return theme === "light" || theme === "dark" || theme === "system"
      ? theme
      : fallback;
  } catch {
    return fallback;
  }
}

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(event, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(event, listener);
  };
}

export function usePreviewTheme() {
  return useSyncExternalStore(subscribe, read, () => "system");
}

export function setPreviewTheme(theme: Theme) {
  fallback = theme;
  try {
    localStorage.setItem(key, theme);
  } catch {
    // The in-memory preference still applies when storage is unavailable.
  }
  window.dispatchEvent(new Event(event));
}
