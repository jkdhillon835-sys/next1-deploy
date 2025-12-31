import { createContext, useContext, useEffect, useState } from "react";
import "./ThemeContext.css";

const ThemeContext = createContext({
  theme: "auto", // "light" | "dark" | "high-contrast" | "auto"
  setTheme: () => {}
});

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme") || "auto";
    return saved;
  });

  useEffect(() => {
    const apply = (t) => {
      if (t === "auto") {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
        document.cookie = `theme=auto; path=/; SameSite=Lax`;
      } else {
        document.documentElement.setAttribute("data-theme", t);
        localStorage.setItem("theme", t);
        document.cookie = `theme=${t}; path=/; SameSite=Lax`;
      }
    };

    apply(theme);

    if (theme === "auto") {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = () => apply("auto");
      media.addEventListener("change", handler);
      return () => media.removeEventListener("change", handler);
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

