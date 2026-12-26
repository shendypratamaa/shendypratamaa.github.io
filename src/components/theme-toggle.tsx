"use client";

import { ContrastIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { toggleTheme } from "@/lib/toggle-theme";

export function ThemeToggle() {
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label="Switch between light and dark"
      className="max-sm:size-11"
    >
      <ContrastIcon className="transition-transform duration-300 dark:rotate-180" />
    </Button>
  );
}
