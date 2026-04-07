"use client";

import { useTheme } from "@/hooks/use-theme";
import { motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";

const ToggleTheme = () => {
  const { resolvedTheme, toggleTheme, mounted } = useTheme();

  if (!mounted) return null; // ⬅️ penting

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={toggleTheme}
      className="rounded-xl text-foreground transition-colors cursor-pointer"
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </motion.button>
  );
};

export default ToggleTheme;