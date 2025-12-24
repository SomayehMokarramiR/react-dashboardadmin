import { useEffect, useState } from "react";
import ThemeContext from "./theme";

export default function ThemeProvider({ children }) {
  const getDefaultTheme = () => {
    return localStorage.getItem("theme") || "light";
  };
  const [theme, setTheme] = useState(getDefaultTheme());

  useEffect(() => {
    //کار من هم جواب داد و درست هست
    // const saved = localStorage.getItem("theme");
    // if (saved) setTheme(saved);
    document.documentElement.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    // <ThemeContext.Provider value={{ toggleTheme, theme }}>
    //   {children}
    // </ThemeContext.Provider>

    ///version 19 to top
    <ThemeContext value={{ toggleTheme, theme }}>
      {children}
    </ThemeContext>
  );
}
