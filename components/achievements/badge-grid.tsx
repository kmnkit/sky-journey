import { Card } from "@/components/ui/card";
import { AREA_BADGES } from "@/lib/constants";

interface BadgeGridProps {
  unlockedBadgeIds: Set<string>;
  className?: string;
}

export function BadgeGrid({ unlockedBadgeIds, className = "" }: BadgeGridProps) {
  return (
    <div className={`grid grid-cols-2 gap-3 ${className}`}>
      {AREA_BADGES.map((badge) => {
        const isUnlocked = unlockedBadgeIds.has(badge.id);
        return (
          <Card
            key={badge.id}
            className={`text-center ${isUnlocked ? "" : "opacity-40 grayscale"}`}
          >
            <div className="mb-1 text-2xl">{isUnlocked ? "🎖️" : "🔒"}</div>
            <div className="text-sm font-medium">{badge.name}</div>
            <div className="text-[10px] text-gray-400">{badge.description}</div>
          </Card>
        );
      })}
    </div>
  );
}
