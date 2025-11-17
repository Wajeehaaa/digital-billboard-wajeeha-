// src/theme/ThemeContext.js
import React, { createContext, useContext, useMemo, useState } from "react";
import { theme as light } from "./theme";

const dark = {
  ...light,
  colors: {
    ...light.colors,
    background: "#111",
    card: "#1E1E1E",
    text: "#fff",
    textSecondary: "#cbd5e1",
    border: "#262626",
  },
};

const Ctx = createContext({ theme: light, isDark: false, toggleTheme: () => {} });

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const value = useMemo(
    () => ({ theme: isDark ? dark : light, isDark, toggleTheme: () => setIsDark(v => !v) }),
    [isDark]
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTheme() { return useContext(Ctx); }
