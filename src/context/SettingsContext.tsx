"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

type Theme = "light" | "dark";

interface SettingsContextType {
  theme: Theme;
  toggleTheme: () => void;

  isFullscreen: boolean;
  toggleFullscreen: () => void;

  spellCheck: boolean;
  toggleSpellCheck: () => void;
}

const SettingsContext = createContext<SettingsContextType>({
  theme: "light",
  toggleTheme: () => {},

  isFullscreen: false,
  toggleFullscreen: () => {},

  spellCheck: true,
  toggleSpellCheck: () => {},
});

export const SettingsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [spellCheck, setSpellCheck] = useState<boolean>(true);

  // Initial theme from localStorage or system
  useEffect(() => {
    const storedTheme = window.localStorage?.getItem("theme") as Theme | null;
    if (storedTheme) {
      setTheme(storedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.classList.toggle("light", theme === "light");
    window.localStorage?.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  const toggleSpellCheck = useCallback(() => {
    setSpellCheck((prev) => !prev);
  }, []);

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "b") {
        e.preventDefault();
        toggleTheme();
      }
      if (e.ctrlKey && e.key === "f") {
        e.preventDefault();
        toggleFullscreen();
      }
      if (e.ctrlKey && e.key === "s") {
        e.preventDefault();
        toggleSpellCheck();
      }

    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [toggleTheme, toggleFullscreen, toggleSpellCheck]);

  return (
    <SettingsContext.Provider
      value={{
        theme,
        toggleTheme,
        isFullscreen,
        toggleFullscreen,
        spellCheck,
        toggleSpellCheck,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => useContext(SettingsContext);
