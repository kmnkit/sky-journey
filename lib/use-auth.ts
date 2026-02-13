"use client";

import { useContext } from "react";
import { AuthContext } from "@/lib/auth-context";
import { TITLES } from "@/lib/constants";

export function useAuth() {
  return useContext(AuthContext);
}

export function getCurrentTitle(prefectureCount: number): string | null {
  let currentTitle: string | null = null;
  for (const title of TITLES) {
    if (prefectureCount >= title.minPrefectures) {
      currentTitle = title.name;
    }
  }
  return currentTitle;
}
