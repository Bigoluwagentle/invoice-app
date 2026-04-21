import React, { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("invoiceTheme");
    return saved ? saved === "dark" : true;
  });

  useEffect(() => {
    document.body.className = isDark ? "dark" : "light";
    localStorage.setItem("invoiceTheme", isDark ? "dark" : "light");
  }, [isDark]);

  function toggleTheme() {
    setIsDark(prev => !prev);
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}