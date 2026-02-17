"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/lib/use-auth";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace("/dashboard");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-6">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-jal-red border-t-transparent" />
      </div>
    );
  }

  if (user) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="mb-2 text-4xl font-bold tracking-tight">
        <span className="text-jal-red">JAL</span> Sky Journey
      </h1>
      <p className="mb-8 max-w-sm text-lg text-gray-600">
        あなたの日本地図を、JALの翼で塗りつぶそう
      </p>
      <div className="mb-12 text-6xl">🗾✈️</div>
      <Button size="lg" onClick={signInWithGoogle}>
        Googleでログイン
      </Button>
      <p className="mt-4 text-xs text-gray-400">
        全47都道府県の制覇を目指そう
      </p>
    </div>
  );
}
