import { useCallback, useEffect, useState } from "react";

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  const toggle = useCallback(() => {
    setDark((current) => {
      try { localStorage.setItem("theme", current ? "light" : "dark"); } catch { /* storage unavailable */ }
      return !current;
    });
  }, []);
  return [dark, toggle];
}
