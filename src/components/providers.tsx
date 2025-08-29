"use client";

import { ThemeProvider } from "@/components/theme-provider";
import { RecipeProvider } from "@/context/recipe-context";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider storageKey="recipica-theme">
      <RecipeProvider>
        {children}
      </RecipeProvider>
    </ThemeProvider>
  );
}
