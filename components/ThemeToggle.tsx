import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  // function toggleTheme() {
  //   const newIsDark = !isDark;
  //   setIsDark(newIsDark);

  //   if (newIsDark) {
  //     document.documentElement.classList.add("dark");
  //     localStorage.setItem("theme", "dark");
  //   } else {
  //     document.documentElement.classList.remove("dark");
  //     localStorage.setItem("theme", "light");
  //   }
  // }

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-background-100 hover:bg-background-200 transition-colors border border-background-300"
      aria-label="Toggle theme"
    >
      {isDark ? <Sun className="w-5 h-5 text-typography-900" /> : <Moon className="w-5 h-5 text-typography-900" />}
    </button>
  );
}

export default ThemeToggle;
