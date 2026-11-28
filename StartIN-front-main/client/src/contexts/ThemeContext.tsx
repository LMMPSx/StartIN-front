import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark";
export const ZOOM_LEVELS = [100, 115, 125, 140, 150] as const;
export type ZoomLevel = (typeof ZOOM_LEVELS)[number];

const THEME_KEY = "startin-theme";
const CONTRAST_KEY = "startin-a11y-contrast";
const ZOOM_KEY = "startin-a11y-zoom";

interface ThemeContextType {
  theme: Theme;
  toggleTheme?: () => void;
  setTheme: (theme: Theme) => void;
  highContrast: boolean;
  setHighContrast: (enabled: boolean) => void;
  toggleHighContrast: () => void;
  zoom: ZoomLevel;
  setZoom: (zoom: ZoomLevel) => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetAccessibility: () => void;
  switchable: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: Theme;
  switchable?: boolean;
}

function readStoredZoom(): ZoomLevel {
  try {
    const raw = Number(localStorage.getItem(ZOOM_KEY));
    if (ZOOM_LEVELS.includes(raw as ZoomLevel)) {
      return raw as ZoomLevel;
    }
  } catch {}
  return 100;
}

export function ThemeProvider({
  children,
  defaultTheme = "light",
  switchable = false,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY) || localStorage.getItem("theme");
      if (stored === "dark" || stored === "light") return stored;
    } catch {}
    return defaultTheme;
  });

  const [highContrast, setHighContrastState] = useState<boolean>(() => {
    try {
      return localStorage.getItem(CONTRAST_KEY) === "true";
    } catch {
      return false;
    }
  });

  const [zoom, setZoomState] = useState<ZoomLevel>(() => readStoredZoom());

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    root.classList.toggle("a11y-high-contrast", highContrast);
    root.style.setProperty("--startin-zoom", String(zoom / 100));
    if (zoom > 100) {
      root.setAttribute("data-zoom-active", "true");
    } else {
      root.removeAttribute("data-zoom-active");
    }

    try {
      if (switchable) {
        localStorage.setItem(THEME_KEY, theme);
        localStorage.setItem("theme", theme);
      }
      localStorage.setItem(CONTRAST_KEY, String(highContrast));
      localStorage.setItem(ZOOM_KEY, String(zoom));
    } catch {}
  }, [theme, highContrast, zoom, switchable]);

  const setTheme = (next: Theme) => {
    setThemeState(next);
  };

  const toggleTheme = switchable
    ? () => setThemeState((prev) => (prev === "light" ? "dark" : "light"))
    : undefined;

  const setHighContrast = (enabled: boolean) => setHighContrastState(enabled);
  const toggleHighContrast = () => setHighContrastState((prev) => !prev);

  const setZoom = (next: ZoomLevel) => setZoomState(next);

  const zoomIn = () => {
    setZoomState((prev) => {
      const idx = ZOOM_LEVELS.indexOf(prev);
      return ZOOM_LEVELS[Math.min(ZOOM_LEVELS.length - 1, idx + 1)];
    });
  };

  const zoomOut = () => {
    setZoomState((prev) => {
      const idx = ZOOM_LEVELS.indexOf(prev);
      return ZOOM_LEVELS[Math.max(0, idx - 1)];
    });
  };

  const resetAccessibility = () => {
    setHighContrastState(false);
    setZoomState(100);
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        highContrast,
        setHighContrast,
        toggleHighContrast,
        zoom,
        setZoom,
        zoomIn,
        zoomOut,
        resetAccessibility,
        switchable,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
