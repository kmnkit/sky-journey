"use client";

import type { ReactNode } from "react";
import { BottomNavigation } from "@/components/layout/bottom-navigation";
import { useAuth } from "@/lib/use-auth";

export function AppShell({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-jal-red border-t-transparent" />
      </div>
    );
  }

  if (!user) return <>{children}</>;

  return (
    <div className="min-h-screen pb-16">
      {children}
      <BottomNavigation />
    </div>
  );
}
