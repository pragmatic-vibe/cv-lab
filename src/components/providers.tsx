"use client";

import { useEffect } from "react";
import { ThemeProvider } from "next-themes";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useCVStore } from "@/store/cv-store";

function StoreHydrator({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const unsubscribe = useCVStore.persist.onFinishHydration(() => {
      useCVStore.temporal.getState().clear();
    });
    void useCVStore.persist.rehydrate();
    return unsubscribe;
  }, []);

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipProvider delayDuration={250}>
        <StoreHydrator>{children}</StoreHydrator>
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}
