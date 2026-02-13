import { TITLES, AREA_BADGES, REGIONS } from "@/lib/constants";

export function getUnlockedTitles(prefectureCount: number) {
  return TITLES.filter((t) => prefectureCount >= t.minPrefectures);
}

export function checkAreaBadge(badgeId: string, visitedPrefectures: Set<string>): boolean {
  const badge = AREA_BADGES.find((b) => b.id === badgeId);
  if (!badge) return false;

  const requiredPrefectures = badge.requiredRegions.flatMap(
    (regionId) => REGIONS[regionId]?.prefectureIds ?? [],
  );

  return requiredPrefectures.every((id) => visitedPrefectures.has(id));
}

export function getUnlockedBadges(visitedPrefectures: Set<string>) {
  return AREA_BADGES.filter((badge) => checkAreaBadge(badge.id, visitedPrefectures));
}
