"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/use-auth";
import { getVisits } from "@/lib/firestore";
import { getUnlockedTitles, getUnlockedBadges } from "@/lib/achievements";
import { TitleCard } from "@/components/achievements/title-card";
import { BadgeGrid } from "@/components/achievements/badge-grid";
import { TITLES } from "@/lib/constants";

export default function AchievementsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [visitedIds, setVisitedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!loading && !user) router.replace("/");
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      getVisits(user.uid).then((visits) =>
        setVisitedIds(new Set(visits.map((v) => v.prefectureId))),
      );
    }
  }, [user]);

  if (loading || !user) return null;

  const unlockedTitles = getUnlockedTitles(visitedIds.size);
  const unlockedTitleNames = new Set(unlockedTitles.map((t) => t.name));
  const unlockedBadges = getUnlockedBadges(visitedIds);
  const unlockedBadgeIds = new Set(unlockedBadges.map((b) => b.id));

  return (
    <div className="px-4 py-4">
      <h1 className="mb-4 text-xl font-bold">称号・バッジ</h1>

      <h2 className="mb-2 font-semibold">称号</h2>
      <div className="mb-6 space-y-2">
        {TITLES.map((title) => (
          <TitleCard
            key={title.name}
            name={title.name}
            description={title.description}
            isUnlocked={unlockedTitleNames.has(title.name)}
          />
        ))}
      </div>

      <h2 className="mb-2 font-semibold">エリアバッジ</h2>
      <BadgeGrid unlockedBadgeIds={unlockedBadgeIds} />
    </div>
  );
}
