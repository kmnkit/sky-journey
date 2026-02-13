import { StampCard } from "@/components/stamps/stamp-card";
import type { Airport } from "@/lib/types";

interface StampGridProps {
  airports: Airport[];
  collectedCodes: Set<string>;
  className?: string;
}

export function StampGrid({ airports, collectedCodes, className = "" }: StampGridProps) {
  return (
    <div className={`grid grid-cols-3 gap-3 sm:grid-cols-4 ${className}`}>
      {airports.map((airport) => (
        <StampCard
          key={airport.code}
          airport={airport}
          isCollected={collectedCodes.has(airport.code)}
        />
      ))}
    </div>
  );
}
