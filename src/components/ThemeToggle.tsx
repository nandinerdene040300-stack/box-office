"use client";

import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();

  const handleToggle = () =>
    setTheme(resolvedTheme === "dark" ? "light" : "dark");

  return (
    <button
      className="hover:bg-[#f5f5f5] rounded-lg size-8 flex justify-center items-center dark:hover:bg-[#181818]"
      onClick={handleToggle}
    >
      <Sun size={16} className="hidden dark:block" />
      <Moon size={16} className="dark:hidden" />
    </button>
  );
};
